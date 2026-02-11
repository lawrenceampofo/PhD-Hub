import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TalentHeatmap } from "@/components/talent-heatmap";

export default function SponsorDashboard() {
    return (
        <div className="space-y-6">
            {/* ── Header ── */}
            <div>
                <h1 className="text-2xl font-semibold tracking-tight">
                    Sponsor Portal
                </h1>
                <p className="text-sm text-muted-foreground mt-1">
                    Industry Partner Talent Intelligence — Knowledge Exchange Pipeline
                </p>
            </div>

            {/* ── KPI Row ── */}
            <div className="grid grid-cols-4 gap-4">
                <Card className="border-border/40">
                    <CardContent className="pt-5 pb-4 px-5">
                        <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
                            PhD Researchers
                        </p>
                        <p className="text-3xl font-bold font-mono mt-1">247</p>
                        <p className="text-xs text-muted-foreground mt-1">
                            Active this cycle
                        </p>
                    </CardContent>
                </Card>
                <Card className="border-border/40">
                    <CardContent className="pt-5 pb-4 px-5">
                        <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
                            Skill Domains
                        </p>
                        <p className="text-3xl font-bold font-mono mt-1">8</p>
                        <p className="text-xs text-muted-foreground mt-1">
                            Mapped competencies
                        </p>
                    </CardContent>
                </Card>
                <Card className="border-border/40">
                    <CardContent className="pt-5 pb-4 px-5">
                        <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
                            Industry Sprints
                        </p>
                        <p className="text-3xl font-bold font-mono mt-1 text-indigo-400">
                            34
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                            Completed this year
                        </p>
                    </CardContent>
                </Card>
                <Card className="border-border/40">
                    <CardContent className="pt-5 pb-4 px-5">
                        <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
                            Avg. CRI (Cohort)
                        </p>
                        <p className="text-3xl font-bold font-mono mt-1 text-emerald-500">
                            53
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                            CRI-3 Pilot level
                        </p>
                    </CardContent>
                </Card>
            </div>

            {/* ── Talent Heatmap ── */}
            <Card className="border-border/40">
                <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                        <div>
                            <CardTitle className="text-sm font-medium">
                                Talent Heatmap
                            </CardTitle>
                            <p className="text-xs text-muted-foreground mt-1">
                                PhD student density by skill domain and programme year
                            </p>
                        </div>
                        <Badge
                            variant="secondary"
                            className="bg-indigo-500/15 text-indigo-300 border-indigo-500/20 text-[11px]"
                        >
                            Live Data
                        </Badge>
                    </div>
                </CardHeader>
                <CardContent>
                    <TalentHeatmap />
                </CardContent>
            </Card>

            {/* ── Top Engagement Areas ── */}
            <div className="grid grid-cols-2 gap-4">
                <Card className="border-border/40">
                    <CardHeader className="pb-3">
                        <CardTitle className="text-sm font-medium">
                            Top Knowledge Exchange Areas
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-3">
                            {[
                                {
                                    area: "Machine Learning & AI",
                                    students: 57,
                                    growth: "+12%",
                                },
                                {
                                    area: "Data Engineering & Analytics",
                                    students: 44,
                                    growth: "+8%",
                                },
                                {
                                    area: "Policy & Governance",
                                    students: 40,
                                    growth: "+15%",
                                },
                                {
                                    area: "IP Strategy & Commercialisation",
                                    students: 29,
                                    growth: "+22%",
                                },
                            ].map((item) => (
                                <div
                                    key={item.area}
                                    className="flex items-center justify-between py-1.5 border-b border-border/20 last:border-0"
                                >
                                    <span className="text-sm">{item.area}</span>
                                    <div className="flex items-center gap-3">
                                        <span className="text-xs font-mono text-muted-foreground">
                                            {item.students} researchers
                                        </span>
                                        <Badge
                                            variant="secondary"
                                            className="bg-emerald-500/15 text-emerald-400 border-emerald-500/20 text-[11px] px-1.5 py-0"
                                        >
                                            {item.growth}
                                        </Badge>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
                <Card className="border-border/40">
                    <CardHeader className="pb-3">
                        <CardTitle className="text-sm font-medium">
                            Partner Engagement Pipeline
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-3">
                            {[
                                {
                                    partner: "NHS Digital",
                                    type: "Healthcare",
                                    status: "Active",
                                },
                                {
                                    partner: "Transport for London",
                                    type: "Public Sector",
                                    status: "Active",
                                },
                                {
                                    partner: "Arm Holdings",
                                    type: "Semiconductor",
                                    status: "Negotiating",
                                },
                                {
                                    partner: "Rolls-Royce SMR",
                                    type: "Energy",
                                    status: "Onboarding",
                                },
                            ].map((item) => (
                                <div
                                    key={item.partner}
                                    className="flex items-center justify-between py-1.5 border-b border-border/20 last:border-0"
                                >
                                    <div>
                                        <span className="text-sm font-medium">{item.partner}</span>
                                        <p className="text-xs text-muted-foreground">{item.type}</p>
                                    </div>
                                    <Badge
                                        variant="secondary"
                                        className={
                                            item.status === "Active"
                                                ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/20 text-[11px] px-2 py-0"
                                                : item.status === "Negotiating"
                                                    ? "bg-amber-500/15 text-amber-400 border-amber-500/20 text-[11px] px-2 py-0"
                                                    : "bg-indigo-500/15 text-indigo-300 border-indigo-500/20 text-[11px] px-2 py-0"
                                        }
                                    >
                                        {item.status}
                                    </Badge>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
