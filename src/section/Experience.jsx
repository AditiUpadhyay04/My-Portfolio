import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

function Experience() {
  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-black px-6 py-28 text-white sm:px-10 lg:px-12"
    >
      {/* Soft background glow */}
      <div className="pointer-events-none absolute right-0 top-1/3 h-[400px] w-[400px] rounded-full bg-violet-500/[0.04] blur-[140px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <p className="text-xs font-medium uppercase tracking-[0.28em] text-violet-400 sm:text-sm">
            EXPERIENCE
          </p>

          <h2 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl lg:text-4xl">
            Where I've <span className="text-violet-400">worked.</span>
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-8 text-gray-400 sm:text-lg">
            A glimpse into the experience that shaped how I approach technology,
            problem-solving, and development.
          </p>
        </motion.div>

        {/* Experience */}
        <motion.article
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="relative mt-16 border-t border-white/10 pt-10"
        >
          <div className="grid gap-10 lg:grid-cols-[1fr_1.35fr] lg:gap-14">
            {/* LEFT — Experience Details */}
            <div className="relative">
              <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                LLM Post-Training Intern
              </h3>

              <p className="mt-3 text-lg font-medium text-violet-400">
                Ethara AI
              </p>

              <p className="mt-2 text-xs font-medium uppercase tracking-[0.18em] text-gray-500 sm:text-sm">
                JAN 7, 2026 — MAY 12, 2026
              </p>
            </div>

            {/* RIGHT — Experience Description */}
            <div className="relative">
              {/* Vertical divider */}
              <div className="absolute -left-6 top-0 hidden h-full w-px bg-white/10 lg:block" />

              {/* Description */}
              <p className="max-w-2xl text-base leading-8 text-gray-400 sm:text-lg">
                Worked as an LLM Post-Training Intern, gaining hands-on
                experience with language model workflows, data handling, and
                response evaluation while contributing to AI-focused development
                tasks.
              </p>

              <ul className="mt-8 space-y-4">
                <li className="flex items-start gap-3 text-sm text-gray-400 sm:text-base">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />
                  Contributed to LLM post-training workflows and data
                  preparation.
                </li>

                <li className="flex items-start gap-3 text-sm text-gray-400 sm:text-base">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />
                  Evaluated model responses for quality, accuracy, and
                  consistency.
                </li>

                <li className="flex items-start gap-3 text-sm text-gray-400 sm:text-base">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />
                  Worked on AI-focused development tasks in a professional
                  environment.
                </li>
              </ul>

              {/* Certificate */}
              <a
                href="certificates/ethara-certificate.pdf"
                target="_blank"
                rel="noreferrer"
                className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors duration-300 hover:text-violet-400"
              >
                View Certificate
                <ArrowUpRight
                  size={15}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </div>
          </div>
        </motion.article>
      </div>
    </section>
  );
}

export default Experience;
