import React from "react";
import { Building, Code } from "lucide-react";

const About = () => {
  const skills = [
    "TypeScript",
    "Node.js",
    "PostgreSQL",
    "AWS (Lambda, ECS, EventBridge, Redshift)",
    "DynamoDB",
    "Redis Streams",
    "BullMQ",
    "Kafka",
    "Stripe",
    "Terraform",
    "Docker",
    "Serverless Framework",
    "OpenSearch / Grafana",
    "AdonisJS",
    "MongoDB",
  ];
  const alsoWorkedWith = ["React", "React Native", "Next.js", "MobX", "gRPC"];

  return (
    <section id="about" className="py-24 px-6">
      <div className="container mx-auto">
        <h2 className="section-heading numbered-heading mb-12">About Me</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="md:col-span-2">
            <div className="space-y-4 text-slate">
              <div className="flex items-center gap-2 mb-4">
                <Building className="text-accent h-5 w-5" />
                <h3 className="text-slate-light font-mono text-lg">
                  Senior Software Engineer
                </h3>
              </div>

              <p>
                Hello! I&apos;m Pratham, a senior backend engineer with 5.5
                years of experience building payments, distributed event
                pipelines and financially-critical APIs on multi-tenant SaaS,
                owning systems end to end.
              </p>
              <p>
                At{" "}
                <a
                  href="https://devslane.com"
                  className="text-primary hover:underline"
                >
                  DevsLane
                </a>{" "}
                I work on{" "}
                <a
                  href="https://featherpms.com/about"
                  className="text-primary hover:underline"
                >
                  FeatherPMS
                </a>
                , a property-management platform integrated with Airbnb, VRBO,
                MyBookingPal, Stripe and Ascent. I own payments (idempotent
                transaction APIs, signed webhooks, immutable audit trails, zero
                duplicate charges), rebuilt our ingestion pipeline on Redis
                Streams (onboarding 7 days → ~3 hours) and built observability
                that cut incident debugging by ~95%. I lead a team of 2–3
                engineers.
              </p>
              <p>
                I also led a Redshift data-sharing re-architecture for a large
                US EV charging company, taking partner data from 175 days stale
                to real time at lower cost, and I&apos;m building an AI
                reporting assistant that can only answer through read-only
                tools.
              </p>

              <div className="flex items-center gap-2 mt-8 mb-4">
                <Code className="text-accent h-5 w-5" />
                <h3 className="text-slate-light font-mono text-lg">
                  Technical Skills
                </h3>
              </div>

              <ul className="grid grid-cols-2 sm:grid-cols-3 gap-x-2 gap-y-3">
                {skills.map((skill, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-2 font-mono text-sm"
                  >
                    <span className="text-accent">▹</span> {skill}
                  </li>
                ))}
              </ul>
              <p className="font-mono text-sm mt-4">
                <span className="text-slate-light">Also worked with:</span>{" "}
                {alsoWorkedWith.join(", ")}
              </p>
            </div>
          </div>

          <div className="relative group ">
            <div className="relative rounded-md overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-t from-accent/30 to-primary/10 group-hover:opacity-75 transition-opacity duration-300 z-10"></div>
              <div className="w-full md:h-[40rem] h-[24rem] bg-gray-300">
                {/* This is where a profile photo would go */}
                <img
                  src="/portfolio/profile.jpg"
                  className="flex items-center justify-center glass-card text-slate-light h-full w-full"
                ></img>
              </div>
            </div>
            <div className="absolute -inset-0.5 rounded-md bg-gradient-to-r from-accent to-primary opacity-75 group-hover:opacity-100 blur transition-all duration-300 -z-10 group-hover:inset-1"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
