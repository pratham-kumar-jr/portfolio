import { useState } from "react";
import { cn } from "@/lib/utils";
import { Briefcase, Star } from "lucide-react";

type JobType = {
  company: string;
  tab: string;
  title: string;
  date: string;
  points: string[];
  highlight?: boolean;
};

const Experience = () => {
  const [activeTabIndex, setActiveTabIndex] = useState(0);

  const jobs: JobType[] = [
    {
      company: "DevsLane",
      tab: "Senior SE",
      title: "Senior Software Engineer",
      date: "May 2024 - Present",
      highlight: true,
      points: [
        "US EV charging client: replaced a failing copy job with Redshift data sharing – found ~1 billion missing rows, proved the fix with an 86-test POC (cutover in 3–7 seconds with rollback), took partner data from 175 days stale to real time and avoided ~$13.8K/year of planned clusters.",
        "US EV charging client: building an AI reporting assistant (POC) where Claude answers only through fixed read-only tools over Redshift, with data scope taken from the verified login token; 156 tests plus golden and prompt-injection evals.",
        "Leading phase 1 of trust accounting: versioned payout plans admins define themselves, so edits never rewrite past payouts – plus an agentic sidecar (POC) that maps a migrating client's historical payouts to plan proposals for admin approval.",
        "Own payments across Stripe and Ascent with zero duplicate charges through one gateway abstraction – idempotent transaction APIs, PaymentIntent state machines, signed webhooks and immutable audit trails.",
        "Built deposit-now, balance-later payments: manual-capture PaymentIntents with off-session card save, Stripe Invoicing with Smart Retries, dunning and 3DS re-engagement, and ledger-based forfeited-deposit reconciliation across 2 checkout engines.",
        "Cut tenant onboarding from 7 days to ~3 hours (56×) by re-architecting ingestion into a horizontally scalable Redis Streams system with circuit breakers, bulkheads and backoff isolating tenants.",
        "Cut incident debug time from ~6 hours to 10–15 minutes (~95%) with end-to-end request and job tracing into S3, Grafana/OpenSearch dashboards and proactive alerting.",
        "Removed a recurring Redis single point of failure, introduced Terraform across dev, stage and prod, built DynamoDB error tracking with automated retries, and eliminated double-bookings with optimistic concurrency control.",
        "Lead a team of 2–3 engineers through code reviews, design docs and mentoring; on-call lead and go-to engineer for hard incidents and architecture calls.",
      ],

    },
    {
      company: "DevsLane",
      tab: "SE",
      title: "Software Engineer",
      date: "May 2023 - May 2024",
      points: [
        "Made critical APIs 2–3× faster at P95/P99 through flamegraph profiling, PostgreSQL query-plan tuning, indexing and tiered caching.",
        "Shipped RAG retrieval pipelines and embedding workflows for natural-language search over property and reservation data.",
        "Built a cross-service health checker that verifies booking-state integrity across payment, inventory, ledger and partner systems.",
        "Built a financial reports pipeline (payouts, income, reconciliation, settlement) with chunked-streaming async jobs and idempotent orchestration – large reports without OOM or partial-failure rework.",
        "Built CI/CD pipelines with linting, unit and integration tests and staged rollout gates, replacing manual deploys with one-click, peer-reviewed releases.",
      ],

    },
    {
      company: "DevsLane",
      tab: "Intern",
      title: "Software Engineer Intern",
      date: "May 2021 - May 2023",
      points: [
        "Designed REST API contracts for booking, inventory and guest-management modules with schemas, error semantics, versioning and OpenAPI docs.",
        "Owned PostgreSQL schema and migration design for new modules – relations, indexing, constraints and zero-downtime migrations in a multi-tenant system.",
        "Built connectors for 3 booking channels (Airbnb, VRBO, MyBookingPal) with auth, webhook handling, retries with backoff and error normalization.",
      ],

    },
  ];

  return (
    <section id="experience" className="py-24 px-6">
      <div className="container mx-auto">
        <h2 className="section-heading numbered-heading mb-12">
          Where I've Worked
        </h2>

        <div className="flex items-center gap-2 mb-6">
          <Briefcase className="text-accent" />
          <p className="text-slate-light italic">
            Building{" "}
            <span className="text-accent font-medium">
              property-management SaaS
            </span>{" "}
            integrated with Airbnb, VRBO, MyBookingPal, Stripe and Ascent
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Tab list */}
          <div className="md:w-32 overflow-x-auto md:overflow-visible">
            <div className="flex md:flex-col">
              {jobs.map((job, i) => (
                <button
                  key={i}
                  className={cn(
                    "px-4 py-3 font-mono text-sm whitespace-nowrap transition-all border-b-2 md:border-b-0 md:border-l-2 flex items-center gap-2",
                    activeTabIndex === i
                      ? "text-accent border-accent bg-secondary md:bg-transparent"
                      : "text-slate border-slate-dark hover:text-accent hover:bg-secondary/30"
                  )}
                  onClick={() => setActiveTabIndex(i)}
                >
                  {job.highlight && (
                    <Star className="w-3 h-3 text-accent opacity-75" />
                  )}
                  {job.tab}
                </button>
              ))}
            </div>
          </div>

          {/* Tab content */}
          <div className="min-h-[300px] md:min-h-[340px] flex-1">
            {jobs.map((job, i) => (
              <div
                key={i}
                className={cn(
                  "h-full transition-opacity",
                  activeTabIndex === i
                    ? "opacity-100 block"
                    : "opacity-0 hidden"
                )}
              >
                <h3 className="text-xl text-slate-light mb-1">
                  <span>{job.title}</span>{" "}
                  <span className="text-accent">@ {job.company}</span>
                </h3>
                <p className="font-mono text-sm text-slate mb-5">{job.date}</p>
                <ul className="space-y-3">
                  {job.points.map((point, j) => (
                    <li key={j} className="flex gap-2 items-start">
                      <span className="text-accent mt-1">▹</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
