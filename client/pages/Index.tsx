import { useMemo } from "react";
import { Button } from "@/components/ui/button";
import StatCard from "@/components/disaster360/StatCard";
import MapEmbed from "@/components/disaster360/MapEmbed";
import { DemographicsPie, CompletionBar } from "@/components/disaster360/Charts";
import { Link } from "react-router-dom";

export default function Index() {
  const stats = useMemo(
    () => [
      { title: "Active Trainings", value: 128, change: "+12%" },
      { title: "Participants", value: 5234, change: "+8%" },
      { title: "States Covered", value: 28, change: "+2" },
      { title: "Completion Rate", value: "86%", change: "+4%" },
    ],
    [],
  );

  const demoPie = [
    { name: "NDRF", value: 24 },
    { name: "Police", value: 32 },
    { name: "Health", value: 18 },
    { name: "SDRF", value: 14 },
    { name: "Others", value: 12 },
  ];

  const completion = [
    { name: "Jan", completed: 62 },
    { name: "Feb", completed: 75 },
    { name: "Mar", completed: 81 },
    { name: "Apr", completed: 88 },
    { name: "May", completed: 92 },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b">
        <div className="container mx-auto grid px-4 py-16 md:grid-cols-2 md:gap-12">
          <div>
            <span className="inline-flex items-center rounded-full bg-brand-saffron/15 px-3 py-1 text-xs font-medium text-brand-saffron">Government-grade • Secure • Real-time</span>
            <h1 className="mt-4 text-4xl md:text-5xl font-extrabold tracking-tight flex items-center gap-3">
              <img src="https://cdn.builder.io/api/v1/image/assets%2F0797f9828e754a1d8b2f4b0c6fba808b%2F0b9fbcf3e5b64473b6b7c172b8938ee5?format=webp&width=800" alt="Disaster360 logo" className="inline-block size-8 rounded-md object-cover" />
              Disaster360
            </h1>
            <p className="mt-3 text-lg text-muted-foreground max-w-xl">
              NDMA’s platform for real-time monitoring, tracking, and reporting of disaster management trainings across India.
              Role-based access for NDMA, SDMA, ATIs and NGO partners.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link to="/trainings">Create Training</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/map">Open GIS Dashboard</Link>
              </Button>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {stats.map((s) => (
                <StatCard key={s.title} title={s.title} value={s.value} change={s.change} />
              ))}
            </div>
          </div>
          <div className="mt-10 md:mt-0">
            <div className="rounded-2xl border bg-card p-3 shadow-lg">
              <MapEmbed height={320} />
            </div>
            <p className="mt-3 text-xs text-muted-foreground">
              Visualize trainings with OpenStreetMap. Filter by state, organization and theme. Highlight coverage gaps.
            </p>
          </div>
        </div>
      </section>

      {/* Analytics preview */}
      <section className="container mx-auto grid gap-6 px-4 py-12 md:grid-cols-3">
        <div className="md:col-span-1 rounded-xl border bg-card p-4">
          <div className="text-sm font-medium">Participant Demographics</div>
          <DemographicsPie data={demoPie} />
        </div>
        <div className="md:col-span-2 rounded-xl border bg-card p-4">
          <div className="text-sm font-medium">Monthly Completion</div>
          <CompletionBar data={completion} />
        </div>
      </section>

      {/* How it works */}
      <section className="container mx-auto px-4 pb-12">
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-xl border bg-card p-5">
            <h3 className="font-semibold">1. Plan</h3>
            <p className="mt-2 text-sm text-muted-foreground">Define objectives, themes and audience. Configure role-based permissions.</p>
          </div>
          <div className="rounded-xl border bg-card p-5">
            <h3 className="font-semibold">2. Execute</h3>
            <p className="mt-2 text-sm text-muted-foreground">Conduct trainings, capture attendance, feedback and certificate status.</p>
          </div>
          <div className="rounded-xl border bg-card p-5">
            <h3 className="font-semibold">3. Analyze</h3>
            <p className="mt-2 text-sm text-muted-foreground">Monitor coverage and performance; generate reports and alerts in real-time.</p>
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="container mx-auto px-4 pb-10">
        <div className="rounded-xl border bg-card p-6">
          <p className="text-sm text-muted-foreground">Trusted by NDMA, SDMAs, ATIs and NGO partners nationwide.</p>
          <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-6">
            <img src="https://cdn.builder.io/api/v1/image/assets%2F0797f9828e754a1d8b2f4b0c6fba808b%2F804cced4389f4f9cafb9f1a876378431?format=webp&width=800" alt="NDMA" className="h-12 w-auto object-contain" />
            <img src="https://cdn.builder.io/api/v1/image/assets%2F0797f9828e754a1d8b2f4b0c6fba808b%2Fc87438da80594e598acb63683ea61d58?format=webp&width=800" alt="SDMA" className="h-12 w-auto object-contain" />
            <img src="https://cdn.builder.io/api/v1/image/assets%2F0797f9828e754a1d8b2f4b0c6fba808b%2F2727675d684f4358adf260cd234e23b2?format=webp&width=800" alt="ATI" className="h-12 w-auto object-contain" />
            <img src="https://cdn.builder.io/api/v1/image/assets%2F0797f9828e754a1d8b2f4b0c6fba808b%2F446b8efb26bd4c1d959185d639db34ac?format=webp&width=800" alt="NGO Partners" className="h-12 w-auto object-contain" />
            <div className="hidden sm:block h-12" />
            <div className="hidden sm:block h-12" />
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="container mx-auto px-4 pb-16">
        <div className="flex flex-col items-center justify-between gap-4 rounded-xl border bg-card p-6 text-center sm:flex-row sm:text-left">
          <div>
            <h3 className="text-lg font-semibold">Ready to get started?</h3>
            <p className="text-sm text-muted-foreground">Log in or create an account to manage trainings and dashboards.</p>
          </div>
          <div className="flex gap-2">
            <Button asChild variant="secondary"><Link to="/login">Log in</Link></Button>
            <Button asChild variant="outline"><Link to="/signup">Sign up</Link></Button>
          </div>
        </div>
      </section>
    </div>
  );
}
