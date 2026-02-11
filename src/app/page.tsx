import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] space-y-8">
      {/* ── Hero ── */}
      <div className="text-center space-y-3">
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="h-12 w-12 rounded-xl bg-indigo-500 flex items-center justify-center shadow-lg shadow-indigo-500/25">
            <span className="text-lg font-bold text-white">IH</span>
          </div>
        </div>
        <h1 className="text-4xl font-bold tracking-tight">
          PhD Leadership Impact Hub
        </h1>
        <p className="text-muted-foreground text-lg max-w-xl mx-auto">
          Compliance engine mapping PhD student activities to UK KEF &amp; REF
          2029 reporting standards.
        </p>
      </div>

      {/* ── Dashboard Cards ── */}
      <div className="grid grid-cols-3 gap-5 w-full max-w-3xl">
        <Link href="/dean" className="group">
          <Card className="border-border/40 h-full transition-all group-hover:border-indigo-500/40 group-hover:shadow-lg group-hover:shadow-indigo-500/5">
            <CardContent className="pt-6 pb-5 px-5 text-center">
              <div className="h-10 w-10 rounded-lg bg-indigo-500/15 flex items-center justify-center mx-auto mb-3">
                <svg
                  className="w-5 h-5 text-indigo-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                  />
                </svg>
              </div>
              <h2 className="font-semibold text-sm">Dean&apos;s View</h2>
              <p className="text-xs text-muted-foreground mt-1">
                Institutional KEF &amp; REF compliance
              </p>
            </CardContent>
          </Card>
        </Link>

        <Link href="/student" className="group">
          <Card className="border-border/40 h-full transition-all group-hover:border-indigo-500/40 group-hover:shadow-lg group-hover:shadow-indigo-500/5">
            <CardContent className="pt-6 pb-5 px-5 text-center">
              <div className="h-10 w-10 rounded-lg bg-indigo-500/15 flex items-center justify-center mx-auto mb-3">
                <svg
                  className="w-5 h-5 text-indigo-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>
              </div>
              <h2 className="font-semibold text-sm">Student View</h2>
              <p className="text-xs text-muted-foreground mt-1">
                Personal CRI &amp; activity tracker
              </p>
            </CardContent>
          </Card>
        </Link>

        <Link href="/sponsor" className="group">
          <Card className="border-border/40 h-full transition-all group-hover:border-indigo-500/40 group-hover:shadow-lg group-hover:shadow-indigo-500/5">
            <CardContent className="pt-6 pb-5 px-5 text-center">
              <div className="h-10 w-10 rounded-lg bg-indigo-500/15 flex items-center justify-center mx-auto mb-3">
                <svg
                  className="w-5 h-5 text-indigo-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                  />
                </svg>
              </div>
              <h2 className="font-semibold text-sm">Sponsor Portal</h2>
              <p className="text-xs text-muted-foreground mt-1">
                Talent heatmap &amp; partner intelligence
              </p>
            </CardContent>
          </Card>
        </Link>
      </div>

      <p className="text-xs text-muted-foreground/60">
        Knowledge Exchange Framework · Research Excellence Framework 2029
      </p>
    </div>
  );
}
