// ============================================================
// Commercial Readiness Index (CRI) Calculator
// Weights: Industry Sprints at 2.0x, Webinars at 0.5x
// Only activities with verificationStatus === true count.
// ============================================================

import type { Activity } from "./mock-data";

/** Activity type weights for CRI calculation */
const ACTIVITY_WEIGHTS: Record<string, number> = {
    industry_sprint: 2.0,
    webinar: 0.5,
    patent_filed: 1.8,
    consultancy: 1.5,
    spin_out_contribution: 1.8,
    software_licence: 1.4,
    industry_placement: 1.3,
    cpd_delivery: 1.0,
    publication: 0.8,
    public_talk: 0.6,
    community_project: 0.7,
    policy_briefing: 0.9,
};

/** Base points per activity before weight multiplier */
const BASE_POINTS = 10;

/** Maximum raw score before normalisation */
const MAX_RAW_SCORE = 120;

export interface CRIResult {
    score: number; // 0–100
    level: string;
    breakdown: {
        activityType: string;
        count: number;
        weight: number;
        contribution: number;
    }[];
}

/**
 * Calculate the Commercial Readiness Index for a set of activities.
 * Only verified activities (verificationStatus === true) are counted.
 */
export function calculateCRI(activities: Activity[]): CRIResult {
    // ⛔ GATE: Only verified activities contribute
    const verified = activities.filter((a) => a.verificationStatus === true);

    // Group by activity type
    const grouped: Record<string, Activity[]> = {};
    for (const a of verified) {
        if (!grouped[a.activityType]) grouped[a.activityType] = [];
        grouped[a.activityType].push(a);
    }

    // Calculate weighted score per type
    const breakdown = Object.entries(grouped).map(([type, acts]) => {
        const weight = ACTIVITY_WEIGHTS[type] ?? 1.0;
        const contribution = acts.length * BASE_POINTS * weight;
        return {
            activityType: type,
            count: acts.length,
            weight,
            contribution,
        };
    });

    // Sum and normalise to 0–100
    const rawTotal = breakdown.reduce((sum, b) => sum + b.contribution, 0);
    const score = Math.min(Math.round((rawTotal / MAX_RAW_SCORE) * 100), 100);

    return {
        score,
        level: assignLevel(score),
        breakdown,
    };
}

function assignLevel(score: number): string {
    if (score >= 80) return "CRI-5 Scale";
    if (score >= 60) return "CRI-4 Revenue";
    if (score >= 40) return "CRI-3 Pilot";
    if (score >= 20) return "CRI-2 Validation";
    return "CRI-1 Ideation";
}
