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
        "Own payments across Stripe and Ascent through one gateway abstraction – idempotent transaction APIs, PaymentIntent state machines, signed webhooks and immutable audit trails – with zero duplicate charges.",
        "Built deposit-now, balance-later split payments: manual-capture PaymentIntents, off-session card save, Stripe Invoicing with Smart Retries and 3DS re-engagement.",
        "Led a Redshift data-sharing re-architecture for a large US EV charging client – found ~1 billion missing rows, proved the fix with an 86-test POC and took partner data from 175 days stale to real time.",
        "Leading phase 1 of trust accounting: versioned, admin-configured payout plans where every booking keeps its plan version.",
        "Building an AI reporting assistant (POC) that answers only through fixed read-only tools, with data scope taken from the verified login token; 156 tests plus prompt-injection evals.",
        "Re-architected ingestion into a horizontally scalable Redis Streams system – tenant onboarding from 7 days to ~3 hours (56× faster).",
        "Built observability (S3, Grafana/OpenSearch, alerting) that cut incident debug time from ~6 hours to 10–15 minutes.",
        "Lead a team of 2–3 engineers and act as on-call lead for hard incidents.",
      ],
    },
    {
      company: "DevsLane",
      tab: "SE",
      title: "Software Engineer",
      date: "May 2023 - May 2024",
      points: [
        "Made critical APIs 2–3× faster at P95/P99 through flamegraph profiling, PostgreSQL query-plan tuning, indexing and tiered caching.",
        "Shipped RAG search over property and reservation data with retrieval pipelines and embeddings.",
        "Built a cross-service health checker that verifies booking state across payment, inventory and ledger.",
        "Built a chunked-streaming financial reports pipeline (payouts, income, reconciliation) with idempotent async jobs.",
      ],
    },
    {
      company: "DevsLane",
      tab: "Intern",
      title: "Software Engineer Intern",
      date: "May 2021 - May 2023",
      points: [
        "Designed REST API contracts across booking, inventory and guest-management modules with OpenAPI documentation.",
        "Built API connectors for Airbnb, VRBO and MyBookingPal – auth, webhook handling, retries with backoff and error normalization.",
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
