# CLAUDE.md

## Project: PhD Leadership Impact Hub

## Tech Stack: Next.js 14, Tailwind CSS, Supabase (Postgres), Shadcn/UI.

## Design System: "Executive Dark Mode". Slate-900 backgrounds, Indigo-500 accents.

## Critical Rules:

1. **NEVER** use generic "Lorem Ipsum". Use real UK University terms (e.g., "Knowledge Exchange", "REF 2029").
2. The **"Export KEF Pack"** button must be the most prominent UI element on the Dean's view.
3. Use **Recharts** for the CRI visualization.

---

# The PhD Leadership Impact Hub — System Architecture

> A compliance engine that maps PhD student activities to UK KEF and REF reporting standards.

---

## 1. Design Philosophy

| Principle | Implementation |
|---|---|
| **Visual Language** | "Executive Audit" — high-contrast dark mode, data-dense but not cluttered |
| **Inspiration** | Bloomberg Terminal × Linear |
| **Typography** | `Inter` (UI), `JetBrains Mono` (data/metrics) |
| **Colour System** | Slate-900 backgrounds, Indigo-500 accents, 60-30-10 rule |
| **Data Density** | Sparklines, inline KPIs, collapsible detail rows |

---

## 2. Postgres Schema

### 2.1 Enums

```sql
-- ============================================================
-- KEF Perspectives (Knowledge Exchange Framework)
-- Seven official perspectives as defined by Research England
-- ============================================================
CREATE TYPE kef_perspective AS ENUM (
  'research_partnerships',
  'working_with_business',
  'working_with_public_third_sector',
  'skills_enterprise_entrepreneurship',
  'local_growth_regeneration',
  'ip_commercialisation',
  'public_community_engagement'
);

-- ============================================================
-- REF 2028 Assessment Elements
-- Three pillars of the Research Excellence Framework
-- ============================================================
CREATE TYPE ref_element AS ENUM (
  'contribution_to_knowledge',      -- 50% weighting
  'engagement_and_impact',           -- 25% weighting (renamed from "Impact" in REF 2021)
  'people_culture_environment'       -- 25% weighting
);

-- ============================================================
-- Activity lifecycle states
-- ============================================================
CREATE TYPE activity_status AS ENUM (
  'draft',
  'in_progress',
  'submitted_for_review',
  'verified',
  'archived'
);

-- ============================================================
-- Commercial Readiness Level (inspired by NASA TRL scale)
-- ============================================================
CREATE TYPE cri_level AS ENUM (
  'cri_1_ideation',
  'cri_2_validation',
  'cri_3_pilot',
  'cri_4_revenue',
  'cri_5_scale'
);
```

### 2.2 Core Tables

```sql
-- ============================================================
-- INSTITUTION
-- Multi-tenancy root. Each subscribing university is a tenant.
-- ============================================================
CREATE TABLE institution (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name            TEXT NOT NULL,
  hesa_code       VARCHAR(8) UNIQUE,           -- HESA institution code
  kef_cluster     VARCHAR(1),                  -- KEF cluster assignment (A-E)
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ============================================================
-- DEPARTMENT
-- Organisational unit within an institution.
-- Maps to REF Units of Assessment at submission time.
-- ============================================================
CREATE TABLE department (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  institution_id  UUID NOT NULL REFERENCES institution(id) ON DELETE CASCADE,
  name            TEXT NOT NULL,
  ref_uoa_code    VARCHAR(4),                  -- REF Unit of Assessment code
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_department_institution ON department(institution_id);

-- ============================================================
-- STUDENT
-- PhD researcher profile.
-- ============================================================
CREATE TABLE student (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  institution_id  UUID NOT NULL REFERENCES institution(id) ON DELETE CASCADE,
  department_id   UUID NOT NULL REFERENCES department(id) ON DELETE RESTRICT,

  -- Identity
  first_name      TEXT NOT NULL,
  last_name       TEXT NOT NULL,
  email           TEXT NOT NULL UNIQUE,
  orcid           VARCHAR(19),                 -- ORCID iD (0000-0000-0000-0000)

  -- Programme
  programme_title TEXT NOT NULL,
  start_date      DATE NOT NULL,
  expected_end    DATE,
  funding_body    TEXT,                         -- e.g. UKRI, Wellcome, Industry

  -- Computed Scores (materialised for dashboard speed)
  cri_score       NUMERIC(5,2) DEFAULT 0.00,   -- Commercial Readiness Index (0–100)
  cri_level       cri_level DEFAULT 'cri_1_ideation',

  created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_student_institution ON student(institution_id);
CREATE INDEX idx_student_department  ON student(department_id);
CREATE INDEX idx_student_cri         ON student(cri_score DESC);

-- ============================================================
-- INDUSTRY PARTNER
-- External organisation engaged through knowledge exchange.
-- ============================================================
CREATE TABLE industry_partner (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  institution_id  UUID NOT NULL REFERENCES institution(id) ON DELETE CASCADE,

  -- Company Profile
  name            TEXT NOT NULL,
  companies_house_id VARCHAR(8),               -- UK Companies House number
  sector          TEXT,                         -- SIC code or free-text
  size            TEXT CHECK (size IN ('micro','small','medium','large')),
  hq_country      VARCHAR(2) DEFAULT 'GB',     -- ISO 3166-1 alpha-2

  -- Engagement
  partnership_start DATE,
  partnership_end   DATE,
  contract_value    NUMERIC(12,2),             -- GBP
  is_sme            BOOLEAN DEFAULT false,

  created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_partner_institution ON industry_partner(institution_id);

-- ============================================================
-- ACTIVITY
-- Any PhD activity that can be mapped to KEF/REF compliance.
-- This is the atomic unit of the compliance engine.
-- ============================================================
CREATE TABLE activity (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id        UUID NOT NULL REFERENCES student(id) ON DELETE CASCADE,

  -- Classification
  title             TEXT NOT NULL,
  description       TEXT,
  activity_type     TEXT NOT NULL,              -- e.g. 'publication', 'patent_filed',
                                                --      'industry_placement', 'public_talk',
                                                --      'consultancy', 'spin_out_contribution',
                                                --      'cpd_delivery', 'community_project'

  -- KEF Mapping (an activity may map to multiple perspectives)
  kef_perspectives  kef_perspective[] NOT NULL DEFAULT '{}',

  -- REF Mapping
  ref_element       ref_element,
  ref_impact_weight NUMERIC(3,2) DEFAULT 0.00, -- 0.00–1.00 contribution weight

  -- Dates & Evidence
  occurred_at       DATE NOT NULL,
  evidence_url      TEXT,                       -- Link to proof/artefact

  -- Verification Gate (only verified activities count towards CRI)
  verification_status BOOLEAN NOT NULL DEFAULT false,

  -- Status
  status            activity_status NOT NULL DEFAULT 'draft',

  -- Commercial Readiness Signals
  has_revenue        BOOLEAN DEFAULT false,
  has_ip             BOOLEAN DEFAULT false,
  has_industry_partner BOOLEAN DEFAULT false,
  market_validation  BOOLEAN DEFAULT false,     -- Customer discovery / LOI received

  created_at        TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at        TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_activity_student       ON activity(student_id);
CREATE INDEX idx_activity_kef           ON activity USING GIN (kef_perspectives);
CREATE INDEX idx_activity_ref           ON activity(ref_element);
CREATE INDEX idx_activity_status        ON activity(status);
CREATE INDEX idx_activity_verified      ON activity(student_id) WHERE verification_status = true;
CREATE INDEX idx_activity_date          ON activity(occurred_at DESC);

-- ============================================================
-- ACTIVITY ↔ INDUSTRY PARTNER (M:N)
-- ============================================================
CREATE TABLE activity_partner (
  activity_id       UUID NOT NULL REFERENCES activity(id) ON DELETE CASCADE,
  partner_id        UUID NOT NULL REFERENCES industry_partner(id) ON DELETE CASCADE,
  role              TEXT DEFAULT 'collaborator', -- 'collaborator', 'funder', 'licensee'
  PRIMARY KEY (activity_id, partner_id)
);

-- ============================================================
-- CRI AUDIT LOG
-- Immutable ledger of every CRI recalculation for compliance.
-- ============================================================
CREATE TABLE cri_audit_log (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id      UUID NOT NULL REFERENCES student(id) ON DELETE CASCADE,
  previous_score  NUMERIC(5,2),
  new_score       NUMERIC(5,2) NOT NULL,
  previous_level  cri_level,
  new_level       cri_level NOT NULL,
  calculation_input JSONB NOT NULL,            -- Full snapshot of inputs
  triggered_by    TEXT NOT NULL,                -- 'activity_created', 'manual_override', etc.
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_cri_audit_student ON cri_audit_log(student_id, created_at DESC);
```

### 2.3 Entity-Relationship Diagram

```mermaid
erDiagram
    INSTITUTION ||--o{ DEPARTMENT : contains
    INSTITUTION ||--o{ STUDENT : enrolls
    INSTITUTION ||--o{ INDUSTRY_PARTNER : registers
    DEPARTMENT  ||--o{ STUDENT : belongs_to
    STUDENT     ||--o{ ACTIVITY : performs
    ACTIVITY    }o--o{ INDUSTRY_PARTNER : involves
    STUDENT     ||--o{ CRI_AUDIT_LOG : tracks
    ACTIVITY    }o--|| KEF_PERSPECTIVE : "maps to (array)"
    ACTIVITY    }o--o| REF_ELEMENT : "maps to"
```

---

## 3. Next.js API Route Structure (App Router)

All routes live under `app/api/` and follow RESTful conventions with tenant-scoped middleware.

```
app/
├── api/
│   ├── auth/
│   │   ├── [...nextauth]/
│   │   │   └── route.ts              # NextAuth.js handler (SSO / institutional login)
│   │   └── session/
│   │       └── route.ts              # GET  → current session + user role
│   │
│   ├── institutions/
│   │   ├── route.ts                  # GET  → list institutions (super-admin)
│   │   │                             # POST → create institution
│   │   └── [institutionId]/
│   │       ├── route.ts              # GET  → institution details
│   │       │                         # PATCH → update institution
│   │       └── departments/
│   │           ├── route.ts          # GET  → list departments
│   │           │                     # POST → create department
│   │           └── [departmentId]/
│   │               └── route.ts      # GET | PATCH | DELETE
│   │
│   ├── students/
│   │   ├── route.ts                  # GET  → list students (filtered, paginated)
│   │   │                             # POST → create student
│   │   └── [studentId]/
│   │       ├── route.ts              # GET  → student profile + CRI score
│   │       │                         # PATCH → update student
│   │       │                         # DELETE → soft-delete student
│   │       ├── activities/
│   │       │   ├── route.ts          # GET  → student's activities (filterable)
│   │       │   │                     # POST → log new activity
│   │       │   └── [activityId]/
│   │       │       └── route.ts      # GET | PATCH | DELETE
│   │       ├── cri/
│   │       │   ├── route.ts          # GET  → current CRI breakdown
│   │       │   └── recalculate/
│   │       │       └── route.ts      # POST → force CRI recalculation
│   │       └── compliance/
│   │           └── route.ts          # GET  → KEF/REF compliance summary
│   │
│   ├── activities/
│   │   ├── route.ts                  # GET  → global activity feed (admin view)
│   │   ├── bulk/
│   │   │   └── route.ts             # POST → bulk import activities (CSV/JSON)
│   │   └── [activityId]/
│   │       ├── route.ts              # GET | PATCH | DELETE
│   │       ├── verify/
│   │       │   └── route.ts          # POST → mark activity as verified
│   │       └── partners/
│   │           └── route.ts          # GET  → partners linked to activity
│   │                                 # POST → link partner to activity
│   │
│   ├── partners/
│   │   ├── route.ts                  # GET  → list industry partners
│   │   │                             # POST → create partner
│   │   └── [partnerId]/
│   │       ├── route.ts              # GET | PATCH | DELETE
│   │       └── activities/
│   │           └── route.ts          # GET  → activities involving this partner
│   │
│   ├── compliance/
│   │   ├── kef/
│   │   │   ├── route.ts             # GET  → institution-wide KEF dashboard data
│   │   │   ├── perspectives/
│   │   │   │   └── route.ts         # GET  → breakdown by all 7 KEF perspectives
│   │   │   └── export/
│   │   │       └── route.ts         # GET  → HE-BCI survey-ready export
│   │   └── ref/
│   │       ├── route.ts             # GET  → institution-wide REF readiness
│   │       ├── impact-cases/
│   │       │   ├── route.ts         # GET  → list potential ICS candidates
│   │       │   │                    # POST → draft new impact case study
│   │       │   └── [caseId]/
│   │       │       └── route.ts     # GET | PATCH | DELETE
│   │       └── export/
│   │           └── route.ts         # GET  → REF submission-ready export
│   │
│   ├── analytics/
│   │   ├── cri/
│   │   │   ├── distribution/
│   │   │   │   └── route.ts         # GET  → CRI distribution across cohort
│   │   │   └── trends/
│   │   │       └── route.ts         # GET  → CRI trend over time
│   │   └── overview/
│   │       └── route.ts             # GET  → executive summary metrics
│   │
│   └── webhooks/
│       ├── orcid/
│       │   └── route.ts             # POST → ORCID publication sync
│       └── companies-house/
│           └── route.ts             # POST → Companies House data updates
│
├── middleware.ts                     # Auth guard, tenant resolution, rate limiting
└── lib/
    ├── db/
    │   ├── supabase.ts              # Supabase client singleton
    │   └── schema.sql               # Schema definition (mirrors SQL above)
    ├── auth/
    │   └── options.ts               # NextAuth configuration (Supabase adapter)
    ├── cri/
    │   └── engine.ts                # CRI calculation engine (§4 below)
    ├── compliance/
    │   ├── kef-mapper.ts            # Activity → KEF perspective mapping logic
    │   └── ref-mapper.ts            # Activity → REF element mapping logic
    └── validators/
        ├── student.ts               # Zod schemas for student payloads
        ├── activity.ts              # Zod schemas for activity payloads
        └── partner.ts               # Zod schemas for partner payloads
```

### 3.1 Key Route Behaviours

| Concern | Implementation |
|---|---|
| **Authentication** | NextAuth.js with institutional SSO (SAML/OIDC). Session token in httpOnly cookie. |
| **Authorisation** | RBAC middleware: `super_admin`, `institution_admin`, `supervisor`, `student`. Row-level filtering via `institution_id`. |
| **Pagination** | Cursor-based (`?cursor=<uuid>&limit=25`). All list endpoints. |
| **Filtering** | Query params: `?kef_perspective=ip_commercialisation&status=verified&from=2024-01-01` |
| **Validation** | Zod schemas in `lib/validators/`. Parsed at route handler entry. 422 on failure. |
| **Rate Limiting** | Token bucket via Upstash Redis. 100 req/min per tenant, 1000 req/min global. |
| **Audit Trail** | All mutations write to `cri_audit_log` when CRI-affecting fields change. |

---

## 4. Commercial Readiness Index (CRI) Algorithm

The CRI quantifies how close a PhD student's portfolio of activities is to generating real-world commercial value. It is designed to align with KEF's **IP & Commercialisation** perspective and feeds directly into REF's **Engagement and Impact** evidence base.

### 4.1 Conceptual Model

```
CRI Score (0–100) = Σ (Dimension Weight × Dimension Score)
```

The index comprises **five weighted dimensions**, each scored 0–100:

```mermaid
graph LR
    A["CRI Score<br/>(0–100)"] --- B["IP Position<br/>25%"]
    A --- C["Industry Engagement<br/>25%"]
    A --- D["Market Validation<br/>20%"]
    A --- E["Revenue Signals<br/>20%"]
    A --- F["Knowledge Exchange<br/>10%"]
```

### 4.2 Dimension Breakdown

| # | Dimension | Weight | What it Measures | Inputs |
|---|---|---|---|---|
| D1 | **IP Position** | 0.25 | Strength of intellectual property portfolio | Patent applications, granted patents, registered designs, software licences, trade secrets documented |
| D2 | **Industry Engagement** | 0.25 | Depth and quality of industry partnerships | Number of active partners, contract value (£), partner diversity (SME vs. large), engagement duration |
| D3 | **Market Validation** | 0.20 | Evidence the market wants this | Customer discovery interviews, letters of intent, pilot agreements, user testing completed |
| D4 | **Revenue Signals** | 0.20 | Proximity to or existence of revenue | Consultancy income, licensing fees, spin-out equity, grant co-funding with industry |
| D5 | **Knowledge Exchange Breadth** | 0.10 | KEF perspective coverage | Number of distinct KEF perspectives addressed by verified activities |

### 4.3 Scoring Functions

```typescript
// lib/cri/engine.ts

interface CRIInput {
  activities: Activity[];         // All activities for the student (engine filters to verified)
  partners: IndustryPartner[];    // All linked industry partners
}

interface DimensionScore {
  dimension: string;
  raw: number;                    // 0–100
  weight: number;                 // 0.00–1.00
  weighted: number;               // raw × weight
  evidence: string[];             // Activity IDs that contributed
}

interface CRIResult {
  score: number;                  // 0–100, two decimal places
  level: CRILevel;
  dimensions: DimensionScore[];
  calculatedAt: Date;
}

// ─── Dimension 1: IP Position ───────────────────────────────
function scoreIPPosition(activities: Activity[]): DimensionScore {
  const ipActivities = activities.filter(a => a.has_ip);

  let raw = 0;

  // Patent filed      → +20 each (max 60)
  const patents = ipActivities.filter(a => a.activity_type === 'patent_filed');
  raw += Math.min(patents.length * 20, 60);

  // Patent granted     → +15 bonus each (max 30)
  const granted = ipActivities.filter(a => a.activity_type === 'patent_granted');
  raw += Math.min(granted.length * 15, 30);

  // Software licence   → +10 each (max 20)
  const licences = ipActivities.filter(a => a.activity_type === 'software_licence');
  raw += Math.min(licences.length * 10, 20);

  // Any other IP activity → +5 each (max 10)
  const other = ipActivities.filter(a =>
    !['patent_filed', 'patent_granted', 'software_licence'].includes(a.activity_type)
  );
  raw += Math.min(other.length * 5, 10);

  return {
    dimension: 'IP Position',
    raw: Math.min(raw, 100),
    weight: 0.25,
    weighted: Math.min(raw, 100) * 0.25,
    evidence: ipActivities.map(a => a.id),
  };
}

// ─── Dimension 2: Industry Engagement ───────────────────────
function scoreIndustryEngagement(
  activities: Activity[],
  partners: IndustryPartner[]
): DimensionScore {
  let raw = 0;

  // Active partners count → 10 pts each (max 30)
  const activePartners = partners.filter(p =>
    !p.partnership_end || new Date(p.partnership_end) > new Date()
  );
  raw += Math.min(activePartners.length * 10, 30);

  // SME diversity bonus → +10 if ≥1 SME partner
  if (activePartners.some(p => p.is_sme)) raw += 10;

  // Contract value tiers
  const totalValue = partners.reduce((sum, p) => sum + (p.contract_value ?? 0), 0);
  if (totalValue >= 100_000) raw += 30;
  else if (totalValue >= 50_000) raw += 20;
  else if (totalValue >= 10_000) raw += 10;

  // Engagement duration → +10 if any partnership > 12 months
  const longTerm = partners.some(p => {
    if (!p.partnership_start) return false;
    const months = monthsBetween(new Date(p.partnership_start), new Date());
    return months >= 12;
  });
  if (longTerm) raw += 15;

  // Industry-linked activities → +5 each (max 15)
  const industryActivities = activities.filter(a => a.has_industry_partner);
  raw += Math.min(industryActivities.length * 5, 15);

  return {
    dimension: 'Industry Engagement',
    raw: Math.min(raw, 100),
    weight: 0.25,
    weighted: Math.min(raw, 100) * 0.25,
    evidence: industryActivities.map(a => a.id),
  };
}

// ─── Dimension 3: Market Validation ─────────────────────────
function scoreMarketValidation(activities: Activity[]): DimensionScore {
  const validated = activities.filter(a => a.market_validation);

  let raw = 0;

  // Customer discovery / user research → +15 each (max 30)
  const discovery = validated.filter(a => a.activity_type === 'customer_discovery');
  raw += Math.min(discovery.length * 15, 30);

  // Letter of Intent / MoU → +25 each (max 50)
  const loi = validated.filter(a => a.activity_type === 'letter_of_intent');
  raw += Math.min(loi.length * 25, 50);

  // Pilot agreement → +30 (max 30)
  const pilots = validated.filter(a => a.activity_type === 'pilot_agreement');
  raw += Math.min(pilots.length * 30, 30);

  return {
    dimension: 'Market Validation',
    raw: Math.min(raw, 100),
    weight: 0.20,
    weighted: Math.min(raw, 100) * 0.20,
    evidence: validated.map(a => a.id),
  };
}

// ─── Dimension 4: Revenue Signals ───────────────────────────
function scoreRevenueSignals(activities: Activity[]): DimensionScore {
  const revenueActivities = activities.filter(a => a.has_revenue);

  let raw = 0;

  // Any revenue-generating activity → automatic 20 base
  if (revenueActivities.length > 0) raw += 20;

  // Consultancy income → +15 each (max 30)
  const consultancy = revenueActivities.filter(a => a.activity_type === 'consultancy');
  raw += Math.min(consultancy.length * 15, 30);

  // Licensing fees → +20 each (max 40)
  const licensing = revenueActivities.filter(a => a.activity_type === 'licence_income');
  raw += Math.min(licensing.length * 20, 40);

  // Spin-out contribution → +30 (binary — involved or not)
  const spinout = revenueActivities.some(a => a.activity_type === 'spin_out_contribution');
  if (spinout) raw += 30;

  return {
    dimension: 'Revenue Signals',
    raw: Math.min(raw, 100),
    weight: 0.20,
    weighted: Math.min(raw, 100) * 0.20,
    evidence: revenueActivities.map(a => a.id),
  };
}

// ─── Dimension 5: Knowledge Exchange Breadth ────────────────
function scoreKEBreadth(activities: Activity[]): DimensionScore {
  // Activities are already pre-filtered to verification_status === true by calculateCRI
  const verified = activities;

  // Collect unique KEF perspectives across all activities
  const perspectiveSet = new Set<string>();
  for (const a of verified) {
    for (const p of a.kef_perspectives) {
      perspectiveSet.add(p);
    }
  }

  // 7 total KEF perspectives → each covered = ~14.3 pts
  const coverage = perspectiveSet.size;
  const raw = Math.round((coverage / 7) * 100);

  return {
    dimension: 'Knowledge Exchange Breadth',
    raw: Math.min(raw, 100),
    weight: 0.10,
    weighted: Math.min(raw, 100) * 0.10,
    evidence: verified.map(a => a.id),
  };
}
```

### 4.4 Composite Score & Level Assignment

```typescript
// ─── Main CRI Engine ────────────────────────────────────────
function calculateCRI(input: CRIInput): CRIResult {
  const { activities, partners } = input;

  // ⛔ GATE: Only verified activities contribute to the CRI score.
  // This is the single enforcement point — all dimension scorers
  // downstream receive pre-filtered data.
  const verified = activities.filter(a => a.verification_status === true);

  const dimensions: DimensionScore[] = [
    scoreIPPosition(verified),
    scoreIndustryEngagement(verified, partners),
    scoreMarketValidation(verified),
    scoreRevenueSignals(verified),
    scoreKEBreadth(verified),
  ];

  const score = parseFloat(
    dimensions.reduce((sum, d) => sum + d.weighted, 0).toFixed(2)
  );

  return {
    score,
    level: assignCRILevel(score),
    dimensions,
    calculatedAt: new Date(),
  };
}

// ─── Level Thresholds ───────────────────────────────────────
function assignCRILevel(score: number): CRILevel {
  if (score >= 80) return 'cri_5_scale';
  if (score >= 60) return 'cri_4_revenue';
  if (score >= 40) return 'cri_3_pilot';
  if (score >= 20) return 'cri_2_validation';
  return 'cri_1_ideation';
}
```

### 4.5 CRI Level Definitions

| Level | Score Range | Label | Description |
|---|---|---|---|
| **CRI-1** | 0 – 19 | Ideation | Research phase. No external validation or IP position. |
| **CRI-2** | 20 – 39 | Validation | Early industry contact. Some IP activity. Market signals emerging. |
| **CRI-3** | 40 – 59 | Pilot | Active partnerships. Pilot agreements or LOIs in place. IP portfolio forming. |
| **CRI-4** | 60 – 79 | Revenue | Revenue generated via consultancy, licensing, or co-funded work. Strong partner network. |
| **CRI-5** | 80 – 100 | Scale | Spin-out potential or active. Multiple revenue streams. Full KEF perspective coverage. |

### 4.6 Recalculation Triggers

The CRI engine fires on the following events:

```typescript
const CRI_TRIGGERS = [
  'activity.created',        // New activity logged
  'activity.verified',       // Activity verification_status → true
  'activity.deleted',        // Activity removed
  'partner.linked',          // Partner added to activity
  'partner.unlinked',        // Partner removed from activity
  'manual.recalculate',      // Admin forces recalculation
] as const;
```

Every recalculation writes to `cri_audit_log` with the full input snapshot, ensuring a complete audit trail for compliance reporting.

---

## 5. Compliance Mapping Engine

### 5.1 KEF Perspective Mapping

Activities are mapped to KEF perspectives using a rule-based system:

| Activity Type | Auto-mapped KEF Perspectives |
|---|---|
| `publication` | `research_partnerships` |
| `patent_filed` / `patent_granted` | `ip_commercialisation` |
| `industry_placement` | `working_with_business`, `skills_enterprise_entrepreneurship` |
| `public_talk` | `public_community_engagement` |
| `consultancy` | `working_with_business`, `ip_commercialisation` |
| `spin_out_contribution` | `ip_commercialisation`, `local_growth_regeneration` |
| `cpd_delivery` | `skills_enterprise_entrepreneurship` |
| `community_project` | `public_community_engagement`, `working_with_public_third_sector` |
| `policy_briefing` | `working_with_public_third_sector`, `local_growth_regeneration` |
| `software_licence` | `ip_commercialisation` |

Supervisors can manually override or add perspectives during the verification step.

### 5.2 REF Readiness Scoring

Each student receives a REF readiness profile based on:

```
REF Readiness = {
  contribution_to_knowledge:   count(activities WHERE verification_status = true AND ref_element = 'contribution_to_knowledge'),
  engagement_and_impact:       count(activities WHERE verification_status = true AND ref_element = 'engagement_and_impact'),
  people_culture_environment:  count(activities WHERE verification_status = true AND ref_element = 'people_culture_environment'),
  impact_case_study_eligible:  student.cri_level >= 'cri_3_pilot' 
                               && has ≥1 activity WHERE verification_status = true AND ref_element = 'engagement_and_impact'
}
```

---

## 6. Tech Stack Summary

| Layer | Technology |
|---|---|
| **Framework** | Next.js 14 (App Router) |
| **Language** | TypeScript (strict mode) |
| **Database** | Supabase (Postgres) |
| **UI Components** | Shadcn/UI |
| **Styling** | Tailwind CSS |
| **Charts** | Recharts |
| **Auth** | NextAuth.js v5 (institutional SSO, Supabase adapter) |
| **Validation** | Zod |
| **Cache / Rate Limit** | Upstash Redis |
| **Hosting** | Vercel (edge middleware) |
| **CI / CD** | GitHub Actions |
| **Monitoring** | Sentry + Vercel Analytics |

---

## 7. Security & Compliance Notes

| Concern | Approach |
|---|---|
| **Data Residency** | All data stored in UK region (eu-west-2). Vercel edge functions pinned to LHR. Supabase project region: `eu-west-2`. |
| **GDPR** | Student data is PII. Right to erasure supported via soft-delete → hard-delete pipeline. Consent tracked per student. |
| **Access Control** | Institution-scoped RLS policies in Supabase Postgres. API middleware enforces tenant boundary. |
| **Audit** | All CRI changes logged to `cri_audit_log`. All API mutations logged with actor, timestamp, and diff. |
| **Encryption** | AES-256 at rest (Supabase default). TLS 1.3 in transit. |

---

*Architecture v1.1 — The PhD Leadership Impact Hub*
*Last updated: 2026-02-11 — Added `verification_status` gate; updated tech stack to Supabase/Tailwind/Shadcn/Recharts*
