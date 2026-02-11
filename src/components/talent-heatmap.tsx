"use client";

import { heatmapData, heatmapSkills, heatmapLevels } from "@/lib/mock-data";

function getDensityColor(density: number): string {
    // Indigo intensity scale from near-transparent to full
    if (density >= 0.8) return "bg-indigo-500/90 text-white";
    if (density >= 0.6) return "bg-indigo-500/60 text-white";
    if (density >= 0.4) return "bg-indigo-500/40 text-indigo-100";
    if (density >= 0.2) return "bg-indigo-500/20 text-indigo-200";
    return "bg-indigo-500/8 text-indigo-300/60";
}

export function TalentHeatmap() {
    const getCell = (skill: string, level: string) =>
        heatmapData.find((c) => c.skill === skill && c.level === level);

    return (
        <div className="overflow-x-auto">
            <table className="w-full border-collapse">
                <thead>
                    <tr>
                        <th className="text-left text-xs font-medium text-muted-foreground p-2 w-40">
                            Skill Domain
                        </th>
                        {heatmapLevels.map((level) => (
                            <th
                                key={level}
                                className="text-center text-xs font-medium text-muted-foreground p-2"
                            >
                                {level}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {heatmapSkills.map((skill) => (
                        <tr key={skill} className="border-t border-border/30">
                            <td className="text-sm font-medium p-2 whitespace-nowrap">
                                {skill}
                            </td>
                            {heatmapLevels.map((level) => {
                                const cell = getCell(skill, level);
                                return (
                                    <td key={level} className="p-1">
                                        <div
                                            className={`rounded-md h-10 flex items-center justify-center text-xs font-mono font-medium transition-colors ${getDensityColor(
                                                cell?.density ?? 0
                                            )}`}
                                            title={`${skill} — ${level}: ${cell?.studentCount ?? 0} students`}
                                        >
                                            {cell?.studentCount ?? 0}
                                        </div>
                                    </td>
                                );
                            })}
                        </tr>
                    ))}
                </tbody>
            </table>

            {/* Legend */}
            <div className="flex items-center gap-3 mt-4 px-2">
                <span className="text-xs text-muted-foreground">Student Density:</span>
                <div className="flex items-center gap-1.5">
                    {[0.1, 0.3, 0.5, 0.7, 0.9].map((d) => (
                        <div
                            key={d}
                            className={`w-6 h-4 rounded-sm ${getDensityColor(d)}`}
                        />
                    ))}
                </div>
                <span className="text-xs text-muted-foreground">Low → High</span>
            </div>
        </div>
    );
}
