import React from "react";
import { ExternalLink, Github, Rocket, Star } from "lucide-react";
import { cn } from "@/lib/utils";

type ProjectType = {
  title: string;
  description: string;
  tags: string[];
  links: {
    github?: string;
    external?: string;
  };
  image?: string;
  sideProject?: boolean;
};

const Projects = () => {
  const featuredProjects: ProjectType[] = [
    {
      title: "FeatherPMS – Payments & Integrations",
      description:
        "Multi-tenant property-management SaaS integrated with Airbnb, VRBO, MyBookingPal, Stripe and Ascent. I own payments (idempotent APIs, signed webhooks, audit trails, split payments), the Redis Streams ingestion pipeline and production reliability.",
      tags: ["TypeScript", "Node.js", "PostgreSQL", "Stripe", "Redis Streams", "AWS", "Terraform"],
      links: {
        external: "https://featherpms.com/about",
      },
      sideProject: false,
    },
    {
      title: "DBQuest",
      description:
        "MongoDB practice platform with 110 exercises across 12 topics and 25+ minute average sessions. The grader runs the user's query and a reference solution on the same in-memory dataset and deep-compares the output, so any correct query passes.",
      tags: ["JavaScript", "MongoDB", "Testing"],
      links: {
        external: "https://dbquest.in",
      },
      sideProject: true,
    },
    {
      title: "Check My URL",
      description:
        "Passive security check that matches fingerprinted server software against NVD, OSV.dev and Wordfence advisories and explains fixes in plain English. Every check returns pass, fail or unknown with evidence.",
      tags: ["Security", "Web"],
      links: {
        external: "https://checkmyurl.in",
      },
      sideProject: true,
    },
  ];

  const otherProjects: ProjectType[] = [
    {
      title: "Payment Saga Orchestrator",
      description:
        "Design and first services of an orchestrated saga over Kafka – compensation, idempotency and failure handling written up as ADRs. In progress.",
      tags: ["TypeScript", "Kafka", "Event-driven"],
      links: {
        github: "https://github.com/pratham-kumar-jr/payment-saga-orchestrator",
      },
      sideProject: true,
    },
    {
      title: "Skribble Game",
      description:
        "A multiplayer drawing and guessing game built with WebSockets. Players take turns drawing while others guess.",
      tags: ["WebSockets", "React", "Node.js"],
      links: {
        github: "https://github.com/pratham-kumar-jr/skribl",
        external: "https://skribble-app.netlify.app/",
      },
      sideProject: true,
    },
  ];

  return (
    <section id="work" className="py-24 px-6">
      <div className="container mx-auto">
        <h2 className="section-heading numbered-heading mb-16">
          Some Things I've Built
        </h2>

        {/* Legend */}
        <div className="flex justify-end gap-6 mb-12 text-sm">
          <div className="flex items-center gap-2">
            <Star className="w-4 h-4 text-primary" />
            <span className="text-slate">Main Projects</span>
          </div>
          <div className="flex items-center gap-2">
            <Rocket className="w-4 h-4 text-accent" />
            <span className="text-slate">Side Projects</span>
          </div>
        </div>

        {/* Featured Projects */}
        <div className="space-y-24 mb-24">
          {featuredProjects.map((project, i) => (
            <div key={i} className="mb-16">
              {/* Project Content */}
              <div className="col-span-12">
                <div className="glass-card p-6 rounded-md shadow-xl">
                  <div className="flex items-center mb-2">
                    <p className="font-mono text-accent text-sm">
                      Featured Project
                    </p>
                    {project.sideProject ? (
                      <Rocket className="w-4 h-4 text-accent ml-2" />
                    ) : (
                      <Star className="w-4 h-4 text-primary ml-2" />
                    )}
                  </div>
                  <h3 className="text-2xl font-semibold mb-4">
                    {project.title}
                  </h3>
                  <div className="text-slate rounded-md mb-4">
                    {project.description}
                  </div>
                  <ul className="flex flex-wrap gap-2 text-xs font-mono text-slate-light mb-6">
                    {project.tags.map((tag, j) => (
                      <li key={j} className="bg-secondary px-3 py-1 rounded">
                        {tag}
                      </li>
                    ))}
                  </ul>
                  <div className="flex gap-4">
                    {project.links.github && (
                      <a
                        href={project.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate-light hover:text-accent"
                      >
                        <Github size={20} />
                      </a>
                    )}
                    {project.links.external && (
                      <a
                        href={project.links.external}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate-light hover:text-accent"
                      >
                        <ExternalLink size={20} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Other Projects */}
        <h3 className="text-2xl font-semibold text-center mb-12">
          Other Noteworthy Projects
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {otherProjects.map((project, i) => (
            <div
              key={i}
              className="glass-card p-6 rounded-md shadow-md hover:transform hover:-translate-y-2 transition-transform duration-300"
            >
              <div className="flex justify-between items-center mb-6">
                <div className="text-accent">
                  {/* Icon based on project type */}
                  <div className="w-10 h-10 rounded-full border-2 border-accent flex items-center justify-center">
                    {project.sideProject ? (
                      <Rocket className="text-accent w-5 h-5" />
                    ) : (
                      <Star className="text-primary w-5 h-5" />
                    )}
                  </div>
                </div>
                <div className="flex gap-4">
                  {project.links.github && (
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-light hover:text-accent"
                    >
                      <Github size={18} />
                    </a>
                  )}
                  {project.links.external && (
                    <a
                      href={project.links.external}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-light hover:text-accent"
                    >
                      <ExternalLink size={18} />
                    </a>
                  )}
                </div>
              </div>
              <h3 className="text-xl font-semibold text-slate-light mb-2">
                {project.title}
              </h3>
              <p className="text-slate text-sm mb-6">{project.description}</p>
              <ul className="flex flex-wrap gap-2 text-xs font-mono text-slate-light">
                {project.tags.slice(0, 4).map((tag, j) => (
                  <li key={j}>{tag}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
