"use client";

import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from "recharts";
import { criTrendData } from "@/lib/mock-data";

export function CRIAreaChart() {
    return (
        <div className="h-[220px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                    data={criTrendData}
                    margin={{ top: 8, right: 8, left: -16, bottom: 0 }}
                >
                    <defs>
                        <linearGradient id="criGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4} />
                            <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                        </linearGradient>
                    </defs>
                    <CartesianGrid
                        strokeDasharray="3 3"
                        stroke="rgba(255,255,255,0.06)"
                        vertical={false}
                    />
                    <XAxis
                        dataKey="month"
                        tick={{ fill: "#94a3b8", fontSize: 11 }}
                        axisLine={false}
                        tickLine={false}
                    />
                    <YAxis
                        domain={[0, 100]}
                        tick={{ fill: "#94a3b8", fontSize: 11 }}
                        axisLine={false}
                        tickLine={false}
                    />
                    <Tooltip
                        contentStyle={{
                            backgroundColor: "#1e1b4b",
                            border: "1px solid rgba(255,255,255,0.1)",
                            borderRadius: "8px",
                            color: "#e2e8f0",
                            fontSize: "12px",
                        }}
                        labelStyle={{ color: "#a5b4fc" }}
                    />
                    <Area
                        type="monotone"
                        dataKey="score"
                        stroke="#6366f1"
                        strokeWidth={2}
                        fill="url(#criGradient)"
                        dot={{ fill: "#6366f1", r: 3, strokeWidth: 0 }}
                        activeDot={{ r: 5, fill: "#818cf8" }}
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
}
