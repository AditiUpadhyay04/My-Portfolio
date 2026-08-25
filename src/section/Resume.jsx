import { motion } from "framer-motion";
import { ArrowUpRight, Download } from "lucide-react";

function Resume() {
  return (
    <section
      id="resume"
      className="relative overflow-hidden bg-black px-6 py-28 text-white sm:px-10 lg:px-12"
    >
      {/* Soft background glow */}
      <div className="pointer-events-none absolute right-1/4 top-1/3 h-[420px] w-[420px] rounded-full bg-violet-500/[0.04] blur-[140px]" />

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <p className="text-xs font-medium uppercase tracking-[0.28em] text-violet-400 sm:text-sm">
            RESUME
          </p>

          <h2 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl lg:text-4xl">
            A closer look at my
            <span className="text-violet-400"> journey.</span>
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-8 text-gray-400 sm:text-lg">
            Explore my education, technical skills, projects, experience, and
            problem-solving journey in one place.
          </p>
        </motion.div>

        {/* Resume Card */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          viewport={{ once: true }}
          className="mt-14 border-t border-white/10 pt-8"
        >
          <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-gray-500">
                Curriculum Vitae
              </p>

              <h3 className="mt-3 text-2xl font-semibold">
                View my complete resume
              </h3>

              <p className="mt-3 max-w-xl text-sm leading-7 text-gray-400 sm:text-base">
                A concise overview of my technical background, projects,
                experience, education, and skills.
              </p>
            </div>

            <div className="flex flex-wrap gap-5">
              {/* View Resume */}
              <a
                href="/RESUME-MERN.pdf"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-white transition-colors duration-300 hover:text-violet-400"
              >
                View Resume
                <ArrowUpRight size={16} />
              </a>

              {/* Download Resume */}
              <a
                href="/RESUME-MERN.pdf"
                download
                className="inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-400/[0.07] px-5 py-2.5 text-sm font-medium text-white transition-all duration-300 hover:border-violet-400 hover:bg-violet-400/[0.12]"
              >
                Download Resume
                <Download size={15} />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Resume;
