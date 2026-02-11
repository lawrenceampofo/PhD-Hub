// ============================================================
// Mock data for the PhD Leadership Impact Hub
// Uses real UK University terminology — never Lorem Ipsum.
// ============================================================

export type KEFPerspective =
    | "research_partnerships"
    | "working_with_business"
    | "working_with_public_third_sector"
    | "skills_enterprise_entrepreneurship"
    | "local_growth_regeneration"
    | "ip_commercialisation"
    | "public_community_engagement";

export type ActivityStatus = "verified" | "pending" | "draft";

export type ActivityType =
    | "publication"
    | "patent_filed"
    | "industry_placement"
    | "public_talk"
    | "consultancy"
    | "spin_out_contribution"
    | "cpd_delivery"
    | "community_project"
    | "industry_sprint"
    | "webinar"
    | "policy_briefing"
    | "software_licence";

export interface Activity {
    id: string;
    studentName: string;
    title: string;
    activityType: ActivityType;
    kefPerspective: KEFPerspective;
    status: ActivityStatus;
    verificationStatus: boolean;
    date: string;
    department: string;
    hasRevenue: boolean;
    hasIP: boolean;
    hasIndustryPartner: boolean;
    marketValidation: boolean;
}

export const KEF_PERSPECTIVE_LABELS: Record<KEFPerspective, string> = {
    research_partnerships: "Research Partnerships",
    working_with_business: "Working with Business",
    working_with_public_third_sector: "Working with Public & Third Sector",
    skills_enterprise_entrepreneurship: "Skills, Enterprise & Entrepreneurship",
    local_growth_regeneration: "Local Growth & Regeneration",
    ip_commercialisation: "IP & Commercialisation",
    public_community_engagement: "Public & Community Engagement",
};

export const ACTIVITY_TYPE_LABELS: Record<ActivityType, string> = {
    publication: "Publication",
    patent_filed: "Patent Filed",
    industry_placement: "Industry Placement",
    public_talk: "Public Talk",
    consultancy: "Consultancy",
    spin_out_contribution: "Spin-out Contribution",
    cpd_delivery: "CPD Delivery",
    community_project: "Community Project",
    industry_sprint: "Industry Sprint",
    webinar: "Webinar",
    policy_briefing: "Policy Briefing",
    software_licence: "Software Licence",
};

export const mockActivities: Activity[] = [
    {
        id: "act-001",
        studentName: "Dr. Amara Osei",
        title: "Knowledge Exchange Workshop — NHS Digital",
        activityType: "industry_sprint",
        kefPerspective: "working_with_business",
        status: "verified",
        verificationStatus: true,
        date: "2026-01-15",
        department: "Computer Science",
        hasRevenue: true,
        hasIP: false,
        hasIndustryPartner: true,
        marketValidation: true,
    },
    {
        id: "act-002",
        studentName: "James Whitfield",
        title: "REF 2029 Impact Case Study — Urban Resilience",
        activityType: "publication",
        kefPerspective: "research_partnerships",
        status: "verified",
        verificationStatus: true,
        date: "2026-01-22",
        department: "Civil Engineering",
        hasRevenue: false,
        hasIP: false,
        hasIndustryPartner: false,
        marketValidation: false,
    },
    {
        id: "act-003",
        studentName: "Priya Sharma",
        title: "Patent Application — ML-based Diagnostic Tool",
        activityType: "patent_filed",
        kefPerspective: "ip_commercialisation",
        status: "pending",
        verificationStatus: false,
        date: "2026-02-01",
        department: "Biomedical Engineering",
        hasRevenue: false,
        hasIP: true,
        hasIndustryPartner: true,
        marketValidation: false,
    },
    {
        id: "act-004",
        studentName: "Dr. Amara Osei",
        title: "CPD Module — Data Ethics for SMEs",
        activityType: "cpd_delivery",
        kefPerspective: "skills_enterprise_entrepreneurship",
        status: "verified",
        verificationStatus: true,
        date: "2026-01-28",
        department: "Computer Science",
        hasRevenue: true,
        hasIP: false,
        hasIndustryPartner: true,
        marketValidation: true,
    },
    {
        id: "act-005",
        studentName: "Liam Chen",
        title: "Public Engagement — Science Festival Talk",
        activityType: "public_talk",
        kefPerspective: "public_community_engagement",
        status: "verified",
        verificationStatus: true,
        date: "2026-02-03",
        department: "Physics",
        hasRevenue: false,
        hasIP: false,
        hasIndustryPartner: false,
        marketValidation: false,
    },
    {
        id: "act-006",
        studentName: "Sofia Martinez",
        title: "Industry Sprint — FinTech Compliance Audit",
        activityType: "industry_sprint",
        kefPerspective: "working_with_business",
        status: "pending",
        verificationStatus: false,
        date: "2026-02-05",
        department: "Business School",
        hasRevenue: true,
        hasIP: false,
        hasIndustryPartner: true,
        marketValidation: true,
    },
    {
        id: "act-007",
        studentName: "James Whitfield",
        title: "Webinar — Sustainable Infrastructure Briefing",
        activityType: "webinar",
        kefPerspective: "public_community_engagement",
        status: "verified",
        verificationStatus: true,
        date: "2026-02-06",
        department: "Civil Engineering",
        hasRevenue: false,
        hasIP: false,
        hasIndustryPartner: false,
        marketValidation: false,
    },
    {
        id: "act-008",
        studentName: "Priya Sharma",
        title: "Consultancy — BioTech Start-up Advisory",
        activityType: "consultancy",
        kefPerspective: "ip_commercialisation",
        status: "verified",
        verificationStatus: true,
        date: "2026-02-07",
        department: "Biomedical Engineering",
        hasRevenue: true,
        hasIP: false,
        hasIndustryPartner: true,
        marketValidation: true,
    },
    {
        id: "act-009",
        studentName: "Liam Chen",
        title: "Community Project — STEM Outreach Programme",
        activityType: "community_project",
        kefPerspective: "working_with_public_third_sector",
        status: "pending",
        verificationStatus: false,
        date: "2026-02-08",
        department: "Physics",
        hasRevenue: false,
        hasIP: false,
        hasIndustryPartner: false,
        marketValidation: false,
    },
    {
        id: "act-010",
        studentName: "Sofia Martinez",
        title: "Policy Briefing — Local Enterprise Partnership",
        activityType: "policy_briefing",
        kefPerspective: "local_growth_regeneration",
        status: "verified",
        verificationStatus: true,
        date: "2026-02-09",
        department: "Business School",
        hasRevenue: false,
        hasIP: false,
        hasIndustryPartner: true,
        marketValidation: false,
    },
    {
        id: "act-011",
        studentName: "Dr. Amara Osei",
        title: "Webinar — AI Governance in Higher Education",
        activityType: "webinar",
        kefPerspective: "public_community_engagement",
        status: "verified",
        verificationStatus: true,
        date: "2026-02-10",
        department: "Computer Science",
        hasRevenue: false,
        hasIP: false,
        hasIndustryPartner: false,
        marketValidation: false,
    },
    {
        id: "act-012",
        studentName: "James Whitfield",
        title: "Industry Sprint — Transport for London Collaboration",
        activityType: "industry_sprint",
        kefPerspective: "working_with_business",
        status: "verified",
        verificationStatus: true,
        date: "2026-02-11",
        department: "Civil Engineering",
        hasRevenue: true,
        hasIP: false,
        hasIndustryPartner: true,
        marketValidation: true,
    },
];

// ── CRI Trend Data (monthly snapshots) ──
export const criTrendData = [
    { month: "Sep 2025", score: 12 },
    { month: "Oct 2025", score: 18 },
    { month: "Nov 2025", score: 27 },
    { month: "Dec 2025", score: 34 },
    { month: "Jan 2026", score: 45 },
    { month: "Feb 2026", score: 53 },
];

// ── Sponsor Heatmap Data ──
export interface HeatmapCell {
    skill: string;
    level: string;
    density: number; // 0–1
    studentCount: number;
}

export const heatmapSkills = [
    "Machine Learning",
    "Data Engineering",
    "Policy Analysis",
    "Lab Research",
    "Project Management",
    "IP Strategy",
    "Grant Writing",
    "Public Speaking",
];

export const heatmapLevels = [
    "Year 1",
    "Year 2",
    "Year 3",
    "Year 4+",
];

export const heatmapData: HeatmapCell[] = [
    // Machine Learning
    { skill: "Machine Learning", level: "Year 1", density: 0.3, studentCount: 8 },
    { skill: "Machine Learning", level: "Year 2", density: 0.6, studentCount: 15 },
    { skill: "Machine Learning", level: "Year 3", density: 0.9, studentCount: 22 },
    { skill: "Machine Learning", level: "Year 4+", density: 0.7, studentCount: 12 },
    // Data Engineering
    { skill: "Data Engineering", level: "Year 1", density: 0.2, studentCount: 5 },
    { skill: "Data Engineering", level: "Year 2", density: 0.5, studentCount: 12 },
    { skill: "Data Engineering", level: "Year 3", density: 0.7, studentCount: 18 },
    { skill: "Data Engineering", level: "Year 4+", density: 0.4, studentCount: 9 },
    // Policy Analysis
    { skill: "Policy Analysis", level: "Year 1", density: 0.1, studentCount: 3 },
    { skill: "Policy Analysis", level: "Year 2", density: 0.3, studentCount: 7 },
    { skill: "Policy Analysis", level: "Year 3", density: 0.5, studentCount: 11 },
    { skill: "Policy Analysis", level: "Year 4+", density: 0.8, studentCount: 19 },
    // Lab Research
    { skill: "Lab Research", level: "Year 1", density: 0.8, studentCount: 20 },
    { skill: "Lab Research", level: "Year 2", density: 0.9, studentCount: 24 },
    { skill: "Lab Research", level: "Year 3", density: 0.6, studentCount: 14 },
    { skill: "Lab Research", level: "Year 4+", density: 0.3, studentCount: 6 },
    // Project Management
    { skill: "Project Management", level: "Year 1", density: 0.1, studentCount: 2 },
    { skill: "Project Management", level: "Year 2", density: 0.3, studentCount: 8 },
    { skill: "Project Management", level: "Year 3", density: 0.6, studentCount: 16 },
    { skill: "Project Management", level: "Year 4+", density: 0.9, studentCount: 21 },
    // IP Strategy
    { skill: "IP Strategy", level: "Year 1", density: 0.05, studentCount: 1 },
    { skill: "IP Strategy", level: "Year 2", density: 0.2, studentCount: 4 },
    { skill: "IP Strategy", level: "Year 3", density: 0.4, studentCount: 10 },
    { skill: "IP Strategy", level: "Year 4+", density: 0.6, studentCount: 14 },
    // Grant Writing
    { skill: "Grant Writing", level: "Year 1", density: 0.1, studentCount: 2 },
    { skill: "Grant Writing", level: "Year 2", density: 0.4, studentCount: 10 },
    { skill: "Grant Writing", level: "Year 3", density: 0.7, studentCount: 17 },
    { skill: "Grant Writing", level: "Year 4+", density: 0.85, studentCount: 20 },
    // Public Speaking
    { skill: "Public Speaking", level: "Year 1", density: 0.2, studentCount: 5 },
    { skill: "Public Speaking", level: "Year 2", density: 0.5, studentCount: 13 },
    { skill: "Public Speaking", level: "Year 3", density: 0.8, studentCount: 19 },
    { skill: "Public Speaking", level: "Year 4+", density: 0.6, studentCount: 15 },
];
