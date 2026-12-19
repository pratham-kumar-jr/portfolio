import React from "react";
import { ArrowRight } from "lucide-react";

const Hero = () => {
  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col justify-center pt-16 pb-32 px-6"
    >
      <div className="container mx-auto animate-fade-in">
        <h1 className="font-mono text-accent mb-5 text-base md:text-lg">
          Senior Backend Engineer · Payments &amp; Distributed Systems
        </h1>
        <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold text-slate-light mb-4 leading-tight">
          Pratham Kumar.
        </h2>
        <h3 className="text-3xl md:text-5xl lg:text-6xl font-bold text-slate mb-6 leading-tight">
          I build{" "}
          <span className="gradient-text">payments and distributed systems</span>.
        </h3>
        <p className="max-w-xl text-slate text-lg mb-12 leading-relaxed">
          Senior backend engineer with 5.5 years building payments, distributed
          event pipelines and financially-critical APIs on multi-tenant SaaS. I
          own payments across Stripe and Ascent with zero duplicate charges, cut
          tenant onboarding from 7 days to ~3 hours, and took a client&apos;s
          partner data from 175 days stale to real time. Strong in{" "}
          <span className="text-accent">TypeScript</span>,{" "}
          <span className="text-accent">Node.js</span>,{" "}
          <span className="text-accent">AWS</span>,{" "}
          <span className="text-accent">PostgreSQL</span>,{" "}
          <span className="text-accent">Stripe</span> and{" "}
          <span className="text-accent">system design</span>.
        </p>
        <a
          href="#work"
          className="button-primary inline-flex items-center gap-2 text-base py-3 px-6 group"
          onClick={(e) => {
            e.preventDefault();
            document.getElementById("work")?.scrollIntoView({
              behavior: "smooth",
            });
          }}
        >
          Check out my work
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </a>
      </div>
    </section>
  );
};

export default Hero;
