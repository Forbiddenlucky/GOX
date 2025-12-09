import { Activity, Brain, Eye, Heart, Mic, TrendingUp, Users, Zap } from "lucide-react";

export function DashboardPreview() {
  return (
    <div className="relative">
      {/* Glow effect behind */}
      <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-3xl" />
      
      {/* Main Dashboard Card */}
      <div className="relative glass-strong rounded-2xl p-6 glow-subtle">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
              <Zap className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h3 className="font-display font-semibold text-foreground">Meeting Analysis</h3>
              <p className="text-xs text-muted-foreground">Real-time intelligence</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs text-emerald-500 font-medium">Live</span>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <MetricCard icon={Heart} label="Heart Rate" value="72" unit="bpm" trend="+2%" color="text-rose-400" />
          <MetricCard icon={Brain} label="Stress Level" value="Low" trend="-15%" color="text-emerald-400" />
          <MetricCard icon={Eye} label="Engagement" value="94%" trend="+8%" color="text-primary" />
          <MetricCard icon={Mic} label="Talk Ratio" value="45:55" color="text-amber-400" />
        </div>

        {/* Participant Analysis */}
        <div className="glass rounded-xl p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-foreground">Participant Signals</span>
            <Users className="w-4 h-4 text-muted-foreground" />
          </div>
          <div className="space-y-3">
            <ParticipantRow name="Sarah Chen" engagement={92} sentiment="positive" />
            <ParticipantRow name="John Smith" engagement={78} sentiment="neutral" />
            <ParticipantRow name="Emily Davis" engagement={85} sentiment="positive" />
          </div>
        </div>
      </div>

      {/* Floating Cards */}
      <div className="absolute -top-4 -right-4 glass rounded-xl p-3 float" style={{ animationDelay: "-1s" }}>
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-primary" />
          <span className="text-xs font-medium text-foreground">Bias Score: 12%</span>
        </div>
      </div>

      <div className="absolute -bottom-4 -left-4 glass rounded-xl p-3 float" style={{ animationDelay: "-4s" }}>
        <div className="flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-emerald-400" />
          <span className="text-xs font-medium text-foreground">+23% Clarity</span>
        </div>
      </div>
    </div>
  );
}

function MetricCard({ 
  icon: Icon, 
  label, 
  value, 
  unit, 
  trend, 
  color 
}: { 
  icon: any; 
  label: string; 
  value: string; 
  unit?: string; 
  trend?: string; 
  color: string;
}) {
  return (
    <div className="glass rounded-xl p-3">
      <div className="flex items-center justify-between mb-2">
        <Icon className={`w-4 h-4 ${color}`} />
        {trend && (
          <span className="text-[10px] font-medium text-emerald-400">{trend}</span>
        )}
      </div>
      <div className="flex items-baseline gap-1">
        <span className="text-xl font-bold text-foreground">{value}</span>
        {unit && <span className="text-xs text-muted-foreground">{unit}</span>}
      </div>
      <span className="text-[10px] text-muted-foreground">{label}</span>
    </div>
  );
}

function ParticipantRow({ 
  name, 
  engagement, 
  sentiment 
}: { 
  name: string; 
  engagement: number; 
  sentiment: "positive" | "neutral" | "negative";
}) {
  const sentimentColors = {
    positive: "bg-emerald-500",
    neutral: "bg-amber-500",
    negative: "bg-rose-500",
  };

  return (
    <div className="flex items-center gap-3">
      <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
        <span className="text-xs font-medium text-muted-foreground">
          {name.split(" ").map(n => n[0]).join("")}
        </span>
      </div>
      <div className="flex-1">
        <div className="flex items-center justify-between mb-1">
          <span className="text-xs font-medium text-foreground">{name}</span>
          <span className="text-[10px] text-muted-foreground">{engagement}%</span>
        </div>
        <div className="h-1.5 bg-muted rounded-full overflow-hidden">
          <div 
            className="h-full bg-primary rounded-full transition-all"
            style={{ width: `${engagement}%` }}
          />
        </div>
      </div>
      <div className={`w-2 h-2 rounded-full ${sentimentColors[sentiment]}`} />
    </div>
  );
}
