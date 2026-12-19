import React from "react";

const Contact = () => {
  return (
    <section id="contact" className="py-24 px-6">
      <div className="container mx-auto max-w-2xl text-center">
        <h3 className="text-4xl md:text-5xl font-bold text-slate-light mb-6">
          Contact
        </h3>
        <p className="text-slate mb-12 text-lg">
          Happy to talk about backend engineering, payments or distributed
          systems. Email is the quickest way to reach me.
        </p>

        <div className="mb-10">
          <a
            href="mailto:pratham.kumar.jr@gmail.com"
            className="button-primary text-base py-4 px-8"
          >
            Email me
          </a>
        </div>

        <div className="text-slate-light flex flex-col items-center">
          <p className="font-mono text-sm mb-2">You can also reach me at:</p>
          <p className="font-mono text-accent mb-1">
            pratham.kumar.jr@gmail.com
          </p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
