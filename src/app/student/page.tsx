import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
    mockActivities,
    KEF_PERSPECTIVE_LABELS,
    ACTIVITY_TYPE_LABELS,
} from "@/lib/mock-data";
import { calculateCRI } from "@/lib/calculate-cri";

export default function StudentDashboard() {
    // Focus on a single student for the student view
    const studentName = "Dr. Amara Osei";
    const studentActivities = mockActivities.filter(
        (a) => a.studentName === studentName
    );
    const cri = calculateCRI(studentActivities);
    const verifiedCount = studentActivities.filter(
        (a) => a.verificationStatus
    ).length;

    // KEF coverage
    const coveredPerspectives = new Set(
        studentActivities
            .filter((a) => a.verificationStatus)
            .map((a) => a.kefPerspective)
    );

    return (
        <div className="space-y-6">
            {/* ── Header ── */}
            <div>
                <h1 className="text-2xl font-semibold tracking-tight">{studentName}</h1>
                <p className="text-sm text-muted-foreground mt-1">
                    PhD Researcher — Computer Science · UKRI Funded
                </p>
            </div>

            {/* ── KPI Row ── */}
            <div className="grid grid-cols-3 gap-4">
                <Card className="border-border/40">
                    <CardContent className="pt-5 pb-4 px-5">
                        <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
                            Personal CRI
                        </p>
                        <p className="text-3xl font-bold font-mono mt-1 text-indigo-400">
                            {cri.score}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">{cri.level}</p>
                    </CardContent>
                </Card>
                <Card className="border-border/40">
                    <CardContent className="pt-5 pb-4 px-5">
                        <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
                            Activities Logged
                        </p>
                        <p className="text-3xl font-bold font-mono mt-1">
                            {studentActivities.length}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                            {verifiedCount} verified
                        </p>
                    </CardContent>
                </Card>
                <Card className="border-border/40">
                    <CardContent className="pt-5 pb-4 px-5">
                        <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
                            KEF Coverage
                        </p>
                        <p className="text-3xl font-bold font-mono mt-1">
                            {coveredPerspectives.size}
                            <span className="text-lg text-muted-foreground">/7</span>
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                            Perspectives addressed
                        </p>
                    </CardContent>
                </Card>
            </div>

            {/* ── CRI Breakdown ── */}
            <Card className="border-border/40">
                <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium">
                        CRI Score Breakdown
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-3">
                        {cri.breakdown.map((b) => (
                            <div key={b.activityType} className="flex items-center gap-3">
                                <span className="text-xs w-36 text-muted-foreground">
                                    {ACTIVITY_TYPE_LABELS[
                                        b.activityType as keyof typeof ACTIVITY_TYPE_LABELS
                                    ] ?? b.activityType}
                                </span>
                                <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-indigo-500 rounded-full transition-all"
                                        style={{
                                            width: `${Math.min((b.contribution / 40) * 100, 100)}%`,
                                        }}
                                    />
                                </div>
                                <span className="text-xs font-mono text-muted-foreground w-16 text-right">
                                    {b.count}× @ {b.weight}x
                                </span>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>

            {/* ── KEF Perspective Coverage ── */}
            <Card className="border-border/40">
                <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium">
                        KEF Perspective Coverage
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-2 gap-2">
                        {Object.entries(KEF_PERSPECTIVE_LABELS).map(([key, label]) => {
                            const covered = coveredPerspectives.has(
                                key as keyof typeof KEF_PERSPECTIVE_LABELS
                            );
                            return (
                                <div
                                    key={key}
                                    className={`flex items-center gap-2 p-2 rounded-md text-xs ${covered
                                            ? "bg-emerald-500/10 text-emerald-400"
                                            : "bg-muted/50 text-muted-foreground"
                                        }`}
                                >
                                    <span
                                        className={`w-1.5 h-1.5 rounded-full ${covered ? "bg-emerald-500" : "bg-muted-foreground/40"
                                            }`}
                                    />
                                    {label}
                                </div>
                            );
                        })}
                    </div>
                </CardContent>
            </Card>

            {/* ── Activity Timeline ── */}
            <Card className="border-border/40">
                <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium">
                        Your Activity Timeline
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-3">
                        {studentActivities.map((a) => (
                            <div
                                key={a.id}
                                className="flex items-start gap-3 py-2 border-b border-border/20 last:border-0"
                            >
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium truncate">{a.title}</p>
                                    <p className="text-xs text-muted-foreground mt-0.5">
                                        {ACTIVITY_TYPE_LABELS[a.activityType]} ·{" "}
                                        {KEF_PERSPECTIVE_LABELS[a.kefPerspective]}
                                    </p>
                                </div>
                                <span className="text-xs font-mono text-muted-foreground shrink-0">
                                    {a.date}
                                </span>
                                <Badge
                                    className={
                                        a.verificationStatus
                                            ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/20 text-[11px] px-2 py-0 shrink-0"
                                            : "bg-amber-500/15 text-amber-400 border-amber-500/20 text-[11px] px-2 py-0 shrink-0"
                                    }
                                >
                                    {a.verificationStatus ? "Verified" : "Pending"}
                                </Badge>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
