"use client";

import { useState } from "react";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CRIAreaChart } from "@/components/cri-area-chart";
import { calculateCRI } from "@/lib/calculate-cri";
import {
    mockActivities,
    KEF_PERSPECTIVE_LABELS,
    ACTIVITY_TYPE_LABELS,
    type KEFPerspective,
} from "@/lib/mock-data";

export default function DeanDashboard() {
    const [kefFilter, setKefFilter] = useState<string>("all");

    const filteredActivities =
        kefFilter === "all"
            ? mockActivities
            : mockActivities.filter((a) => a.kefPerspective === kefFilter);

    const cri = calculateCRI(mockActivities);

    // Build a human-readable tooltip from the CRI breakdown
    const totalContribution = cri.breakdown.reduce((s, b) => s + b.contribution, 0);
    const criTooltipLines = cri.breakdown
        .sort((a, b) => b.contribution - a.contribution)
        .map((b) => {
            const pct = totalContribution > 0 ? Math.round((b.contribution / totalContribution) * 100) : 0;
            const label = ACTIVITY_TYPE_LABELS[b.activityType as keyof typeof ACTIVITY_TYPE_LABELS] ?? b.activityType;
            return `${label}: ${pct}% (${b.count}× @ ${b.weight}x)`;
        });

    const verifiedCount = mockActivities.filter(
        (a) => a.verificationStatus
    ).length;
    const pendingCount = mockActivities.filter(
        (a) => !a.verificationStatus
    ).length;

    const handleExportCSV = () => {
        console.log("── Export KEF Pack ──");
        console.log("Activities:", filteredActivities.length);
        console.log("Filter:", kefFilter === "all" ? "All Perspectives" : KEF_PERSPECTIVE_LABELS[kefFilter as KEFPerspective]);
        console.log("Data:", JSON.stringify(filteredActivities, null, 2));
    };

    return (
        <div className="space-y-6">
            {/* ── Header ── */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-semibold tracking-tight">
                        Dean&apos;s Dashboard
                    </h1>
                    <p className="text-sm text-muted-foreground mt-1">
                        Knowledge Exchange &amp; REF 2029 Compliance Overview
                    </p>
                </div>
                <Button
                    onClick={handleExportCSV}
                    size="lg"
                    className="bg-indigo-500 hover:bg-indigo-600 text-white font-semibold px-12 py-5 text-lg shadow-lg shadow-indigo-500/25 transition-all hover:shadow-indigo-500/40 hover:scale-[1.02] active:scale-[0.98]"
                >
                    <svg
                        className="w-6 h-6 mr-2.5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                        />
                    </svg>
                    Export KEF Pack
                </Button>
            </div>

            {/* ── KPI Row ── */}
            <div className="grid grid-cols-4 gap-4">
                <div className="relative group/cri">
                    <Card className="border-border/40 cursor-help transition-colors hover:border-indigo-500/30">
                        <CardContent className="pt-5 pb-4 px-5">
                            <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
                                CRI Score
                                <span className="ml-1 inline-block w-3 h-3 rounded-full border border-muted-foreground/40 text-[9px] leading-3 text-center align-middle">?</span>
                            </p>
                            <p className="text-3xl font-bold font-mono mt-1 text-indigo-400">
                                {cri.score}
                            </p>
                            <p className="text-xs text-muted-foreground mt-1">{cri.level}</p>
                        </CardContent>
                    </Card>
                    {/* CSS group-hover tooltip */}
                    <div className="absolute left-0 top-full mt-2 z-50 w-72 rounded-lg border border-border/60 bg-popover p-3 shadow-xl opacity-0 invisible group-hover/cri:opacity-100 group-hover/cri:visible transition-all duration-200 pointer-events-none">
                        <p className="text-xs font-semibold mb-1.5">CRI Calculation Breakdown</p>
                        <div className="space-y-0.5">
                            {criTooltipLines.map((line, i) => (
                                <p key={i} className="text-[11px] text-muted-foreground font-mono">{line}</p>
                            ))}
                        </div>
                        <p className="text-[10px] text-muted-foreground/70 mt-2 border-t border-border/40 pt-1.5">
                            Only verified activities contribute. Industry Sprints: 2.0x · Webinars: 0.5x
                        </p>
                    </div>
                </div>
                <Card className="border-border/40">
                    <CardContent className="pt-5 pb-4 px-5">
                        <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
                            Total Activities
                        </p>
                        <p className="text-3xl font-bold font-mono mt-1">
                            {mockActivities.length}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                            This academic year
                        </p>
                    </CardContent>
                </Card>
                <Card className="border-border/40">
                    <CardContent className="pt-5 pb-4 px-5">
                        <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
                            Verified
                        </p>
                        <p className="text-3xl font-bold font-mono mt-1 text-emerald-500">
                            {verifiedCount}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                            REF-eligible entries
                        </p>
                    </CardContent>
                </Card>
                <Card className="border-border/40">
                    <CardContent className="pt-5 pb-4 px-5">
                        <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
                            Pending Review
                        </p>
                        <p className="text-3xl font-bold font-mono mt-1 text-amber-500">
                            {pendingCount}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                            Awaiting verification
                        </p>
                    </CardContent>
                </Card>
            </div>

            {/* ── CRI Chart ── */}
            <Card className="border-border/40">
                <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                        Commercial Readiness Index — Cohort Trend
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <CRIAreaChart />
                </CardContent>
            </Card>

            {/* ── Activity Table ── */}
            <Card className="border-border/40">
                <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                        <CardTitle className="text-sm font-medium">
                            Recent Student Activities
                        </CardTitle>
                        <Select value={kefFilter} onValueChange={setKefFilter}>
                            <SelectTrigger className="w-[260px] h-8 text-xs">
                                <SelectValue placeholder="Filter by KEF Perspective" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All KEF Perspectives</SelectItem>
                                {Object.entries(KEF_PERSPECTIVE_LABELS).map(([key, label]) => (
                                    <SelectItem key={key} value={key}>
                                        {label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </CardHeader>
                <CardContent className="pt-0">
                    <Table>
                        <TableHeader>
                            <TableRow className="hover:bg-transparent border-border/40">
                                <TableHead className="text-xs h-8">Student</TableHead>
                                <TableHead className="text-xs h-8">Activity</TableHead>
                                <TableHead className="text-xs h-8">Type</TableHead>
                                <TableHead className="text-xs h-8">KEF Perspective</TableHead>
                                <TableHead className="text-xs h-8">Department</TableHead>
                                <TableHead className="text-xs h-8">Date</TableHead>
                                <TableHead className="text-xs h-8">Status</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredActivities.map((activity) => (
                                <TableRow
                                    key={activity.id}
                                    className="border-border/20 hover:bg-accent/50"
                                >
                                    <TableCell className="py-2 text-xs font-medium">
                                        {activity.studentName}
                                    </TableCell>
                                    <TableCell className="py-2 text-xs max-w-[260px] truncate">
                                        {activity.title}
                                    </TableCell>
                                    <TableCell className="py-2 text-xs text-muted-foreground">
                                        {ACTIVITY_TYPE_LABELS[activity.activityType]}
                                    </TableCell>
                                    <TableCell className="py-2 text-xs text-muted-foreground">
                                        {KEF_PERSPECTIVE_LABELS[activity.kefPerspective]}
                                    </TableCell>
                                    <TableCell className="py-2 text-xs text-muted-foreground">
                                        {activity.department}
                                    </TableCell>
                                    <TableCell className="py-2 text-xs text-muted-foreground font-mono">
                                        {activity.date}
                                    </TableCell>
                                    <TableCell className="py-2">
                                        <Badge
                                            variant={
                                                activity.verificationStatus
                                                    ? "default"
                                                    : "secondary"
                                            }
                                            className={
                                                activity.verificationStatus
                                                    ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/20 hover:bg-emerald-500/20 text-[11px] px-2 py-0"
                                                    : "bg-amber-500/15 text-amber-400 border-amber-500/20 hover:bg-amber-500/20 text-[11px] px-2 py-0"
                                            }
                                        >
                                            {activity.verificationStatus ? "Verified" : "Pending"}
                                        </Badge>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                    {filteredActivities.length === 0 && (
                        <div className="text-center py-8 text-sm text-muted-foreground">
                            No activities found for this KEF Perspective.
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
