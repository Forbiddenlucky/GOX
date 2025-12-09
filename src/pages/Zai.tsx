import React, { useEffect, useRef, useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { ArrowRight, Bot, Sparkles } from "lucide-react";

/**
 * ZaiWithChatbotAdvanced.tsx
 *
 * - Premium CTA styles to match the screenshot (left cyan gradient pill + right dark outlined button)
 * - Chat widget with quick suggestions, typing indicator, and Advanced Mode (server LLM) placeholder
 *
 * Usage:
 *   <ZaiWithChatbotAdvanced siteUrl="https://your-site.com" />
 *
 * NOTES:
 * - For reliable site metadata fetching you should implement a server-side proxy endpoint:
 *     GET /api/preview?url=https://your-site.com
 *   that fetches HTML and returns JSON { title, description }.
 * - To enable real LLM responses, implement POST /api/chat that accepts { prompt, siteInfo } and returns { reply }.
 */

const SITE_URL: string | null = null; // optional default site URL

/* ------------------ Utilities ------------------ */

function extractSiteInfo(htmlText: string) {
  const titleMatch = htmlText.match(/<title>(.*?)<\/title>/i);
  const metaDescMatch = htmlText.match(
    /<meta\s+(?:name|property)=(?:["'](?:description|og:description)["'])\s+content=(?:["'])(.*?)(?:["'])\s*\/?>/i
  );
  return {
    title: titleMatch ? titleMatch[1].trim() : undefined,
    description: metaDescMatch ? metaDescMatch[1].trim() : undefined,
    raw: htmlText.slice(0, 5000),
  };
}

async function fetchSitePreviewClient(siteUrl: string) {
  try {
    const res = await fetch(siteUrl, { mode: "cors" });
    const text = await res.text();
    return extractSiteInfo(text);
  } catch {
    return null;
  }
}

/* ------------------ Chat helpers ------------------ */

function defaultBotIntro(siteUrl?: string) {
  return siteUrl
    ? `Hello — I'm Zai. I'm ready to help. I will use metadata from ${siteUrl} when available.`
    : "Hello — I'm Zai. Ask about your hiring process or paste a URL / type 'fetch' to try reading your site.";
}

/* ------------------ CTA components ------------------ */

/* Left cyan gradient pill matching screenshot */
function ChatWithZaiCTA({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      aria-label="Chat with Zai"
      className="inline-flex items-center gap-3 px-5 py-3 rounded-full bg-gradient-to-r from-[#00d2ff] via-[#3aa7ff] to-[#4b7bff] text-white shadow-md"
    >
      <span className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
        <Bot className="w-4 h-4 text-white" />
      </span>
      <span className="font-semibold">Chat with Zai</span>
    </button>
  );
}

/* Right dark outlined button with cyan glow */
function SeeZaiCTA({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      aria-label="See Zai in Action"
      className="ml-4 px-6 py-3 rounded-full bg-transparent text-white font-semibold border border-cyan-500/30 shadow-[0_0_20px_rgba(0,210,255,0.06)] hover:shadow-[0_0_28px_rgba(0,210,255,0.12)] transition"
      style={{ boxShadow: "inset 0 0 0 1px rgba(8,145,178,0.06)" }}
    >
      See Zai in Action <ArrowRight className="w-4 h-4 inline-block ml-2" />
    </button>
  );
}

/* ------------------ Main Component ------------------ */

export default function ZaiWithChatbotAdvanced({ siteUrl: propSiteUrl }: { siteUrl?: string }) {
  const effectiveSiteUrl = propSiteUrl || SITE_URL;
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState<{ id: number; role: "bot" | "user"; text: string }[]>([
    { id: 1, role: "bot", text: defaultBotIntro(effectiveSiteUrl || undefined) },
  ]);
  const idRef = useRef(2);
  const [input, setInput] = useState("");
  const [loadingSite, setLoadingSite] = useState(false);
  const [siteInfo, setSiteInfo] = useState<any | null>(null);
  const [typing, setTyping] = useState(false);
  const [advancedMode, setAdvancedMode] = useState(false); // toggles server LLM usage
  const messagesRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // auto-scroll chat to bottom on new messages
    if (messagesRef.current) {
      messagesRef.current.scrollTop = messagesRef.current.scrollHeight + 200;
    }
  }, [messages, chatOpen, typing]);

  async function tryFetchSite(url?: string) {
    const useUrl = url || effectiveSiteUrl;
    if (!useUrl) {
      appendBot("No site URL available. Please provide a full URL (e.g. https://your-site.com).");
      return null;
    }

    appendBot(`Attempting to fetch site metadata from ${useUrl}...`);
    setLoadingSite(true);

    // 1) Try client fetch (fast but may be blocked by CORS)
    const clientInfo = await fetchSitePreviewClient(useUrl);
    if (clientInfo) {
      setSiteInfo(clientInfo);
      setLoadingSite(false);
      appendBot(`Fetched metadata: ${clientInfo.title || "No title"} — ${clientInfo.description ? clientInfo.description.slice(0, 200) : "No description"}`);
      return clientInfo;
    }

    // 2) Client fetch failed — instruct to use server proxy
    setLoadingSite(false);
    appendBot(
      "Client fetch failed (likely CORS). For robust fetching, set up a simple server endpoint that fetches the HTML and returns title/description. I can provide a Node/Express example if you want."
    );
    return null;
  }

  function appendUser(text: string) {
    const id = idRef.current++;
    setMessages((m) => [...m, { id, role: "user", text }]);
  }
  function appendBot(text: string) {
    const id = idRef.current++;
    setMessages((m) => [...m, { id, role: "bot", text }]);
  }

  async function handleSend() {
    const txt = input.trim();
    if (!txt) return;
    appendUser(txt);
    setInput("");

    // If user typed/pasted a URL or 'fetch' keyword, trigger fetch flow
    if (/https?:\/\//i.test(txt) || txt.toLowerCase().includes("fetch")) {
      await tryFetchSite(txt.match(/https?:\/\/[^\s]+/) ? (txt.match(/https?:\/\/[^\s]+/)![0]) : undefined);
      return;
    }

    // Build prompt. If advanced mode is on, call server LLM endpoint.
    const promptSummary = siteInfo ? `Site title: ${siteInfo.title || "N/A"}; description: ${siteInfo.description || "N/A"}.` : "No site metadata available.";

    const quickReply = `User: ${txt}\n\nContext: ${promptSummary}\n\nAnswer concisely.`;

    // If advanced mode enabled and /api/chat exists, forward to server
    if (advancedMode) {
      setTyping(true);
      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ prompt: quickReply, siteInfo }),
        });
        const json = await res.json();
        const reply = json?.reply || "Server did not return a reply.";
        setTyping(false);
        appendBot(reply);
        return;
      } catch (err) {
        setTyping(false);
        appendBot("Advanced mode failed (server error). Falling back to local quick answers.");
      }
    }

    // Local lightweight reply logic (fallback)
    setTyping(true);
    await new Promise((r) => setTimeout(r, 450)); // small delay for UX
    setTyping(false);

    // Very simple, safe rule-based answers:
    const low = txt.toLowerCase();
    if (low.includes("pricing") || low.includes("price")) {
      appendBot(
        siteInfo?.description
          ? `I couldn't find explicit pricing in the meta description. If you want exact plans/prices, provide the pricing page URL or enable Advanced Mode to search deeper. (${siteInfo.description.slice(0, 120)}...)`
          : "I don't have pricing info. Provide a pricing page URL or enable Advanced Mode for deeper lookups."
      );
      return;
    }
    if (low.includes("what is zai") || low.includes("who is zai") || low.includes("zai")) {
      appendBot("Zai is a recruiting intelligence assistant that evaluates candidates using verbal and non-verbal signals and provides hiring recommendations.");
      return;
    }
    if (low.includes("features") || low.includes("capabilities")) {
      appendBot(siteInfo?.description ? `Site summary: ${siteInfo.description}` : "No site metadata. Provide URL or enable Advanced Mode for detailed features.");
      return;
    }

    // fallback generic reply
    appendBot(siteInfo ? `Using site context: ${siteInfo.title || "N/A"} — ${siteInfo.description ? siteInfo.description.slice(0, 200) : "no meta description"}` : "I don't have site metadata. Paste a URL or type 'fetch'.");
  }

  /* Quick suggestion chips */
  const suggestions = [
    "What is Zai?",
    "List main features",
    "Do you support integrations?",
    "How is bias detected?",
    "Show pricing (or provide pricing page)"
  ];

  return (
    <Layout>
      {/* Hero */}
      <section className="pt-24 pb-16 relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-white/80 mb-6">
              <Sparkles className="w-4 h-4 text-white/80" />
              <span className="text-sm font-medium">Human-first. Science-backed.</span>
            </div>

            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white">
              Your AI <span className="text-gradient">Recruiting Intelligence</span> Partner
            </h1>

            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
              Zai analyzes verbal and non-verbal signals to provide fair, science-backed hiring recommendations.
            </p>

            <div className="flex items-center justify-center">
              <ChatWithZaiCTA onClick={() => setChatOpen(true)} />
              <SeeZaiCTA onClick={() => alert("Demo: See Zai in Action")} />
            </div>
          </div>
        </div>
      </section>

      {/* Chat widget */}
      <div className={`fixed bottom-6 right-6 z-50 flex flex-col items-end ${chatOpen ? "" : "pointer-events-none"}`}>
        {chatOpen && (
          <div className="w-[400px] max-w-full bg-[#0b1220]/80 backdrop-blur-md rounded-2xl shadow-2xl p-4 pointer-events-auto border border-white/3">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#00d2ff] to-[#4b7bff] flex items-center justify-center">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="font-semibold text-white">Zai — Recruiting Assistant</div>
                  <div className="text-xs text-muted-foreground">{effectiveSiteUrl ? `Using: ${effectiveSiteUrl}` : "Demo mode (no site configured)"}</div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <label className="text-xs text-muted-foreground flex items-center gap-2">
                  <input type="checkbox" checked={advancedMode} onChange={(e) => setAdvancedMode(e.target.checked)} />
                  Advanced
                </label>
                <button onClick={() => setChatOpen(false)} className="text-sm px-2 py-1 rounded hover:bg-white/5 text-white/70">Close</button>
              </div>
            </div>

            {/* quick suggestions */}
            <div className="flex flex-wrap gap-2 mb-3">
              {suggestions.map((s) => (
                <button
                  key={s}
                  onClick={() => {
                    appendUser(s);
                    setTimeout(() => {
                      // auto-handle suggestion the same as typed
                      setInput("");
                      // trigger processing
                      // reuse handleSend logic path by calling internal branch
                      (async () => {
                        // use local logic: if suggestion contains 'pricing' we'll simulate a send
                        if (s.toLowerCase().includes("pricing")) {
                          appendBot("To get pricing, paste the pricing URL or enable Advanced Mode.");
                        } else {
                          appendBot(await (async () => {
                            // quick local replies mirroring handleSend simplified flow
                            if (s.toLowerCase().includes("zai")) return "Zai is a recruiting intelligence assistant analyzing human signals for hiring.";
                            if (s.toLowerCase().includes("features")) return siteInfo?.description ? `Site summary: ${siteInfo.description}` : "No site metadata. Paste a URL or enable Advanced Mode.";
                            if (s.toLowerCase().includes("bias")) return "Zai detects interviewer patterns and flags possible bias signals for review.";
                            return "I can answer that. Enable Advanced Mode for deeper responses.";
                          })());
                        }
                      })();
                    }, 150);
                  }}
                  className="px-3 py-1 text-xs rounded-full bg-white/6 text-white hover:bg-white/8"
                >
                  {s}
                </button>
              ))}
            </div>

            {/* messages */}
            <div ref={messagesRef} className="h-64 overflow-auto mb-3 p-2 space-y-2 bg-white/2 rounded">
              {messages.map((m) => (
                <div key={m.id} className={`flex ${m.role === "bot" ? "justify-start" : "justify-end"}`}>
                  <div className={`max-w-[78%] px-3 py-2 rounded-lg ${m.role === "bot" ? "bg-white/8 text-white" : "bg-gradient-to-r from-[#00d2ff] to-[#4b7bff] text-white"}`}>
                    <div className="text-sm">{m.text}</div>
                  </div>
                </div>
              ))}

              {typing && (
                <div className="flex justify-start">
                  <div className="px-3 py-2 rounded-lg bg-white/8 text-white text-sm">
                    <div className="flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-white/60 animate-pulse" />
                      <span className="w-2 h-2 rounded-full bg-white/40 animate-pulse delay-100" />
                      <span className="w-2 h-2 rounded-full bg-white/20 animate-pulse delay-200" />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* input */}
            <div className="flex gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                placeholder="Ask about the site, hiring, or paste a URL / type 'fetch'..."
                className="flex-1 rounded-lg p-2 bg-white/5 text-white border border-white/6"
              />
              <Button onClick={handleSend} size="sm">Send</Button>
            </div>

            <div className="text-xs text-muted-foreground mt-2">
              Tip: Client fetch may be blocked by some sites (CORS). For guaranteed metadata, create a server endpoint to fetch and return title/description. I can provide that snippet.
            </div>
          </div>
        )}

        {!chatOpen && (
          <div className="pointer-events-auto">
            <button onClick={() => setChatOpen(true)} className="w-14 h-14 rounded-full bg-white/6 flex items-center justify-center shadow-lg">
              <Bot className="w-6 h-6 text-white" />
            </button>
          </div>
        )}
      </div>
    </Layout>
  );
}
