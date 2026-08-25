import { motion } from "framer-motion";

function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-black px-6 py-28 text-white sm:px-10 lg:px-12"
    >
      {/* Soft background glow */}
      <div className="pointer-events-none absolute right-0 top-1/3 h-[350px] w-[350px] rounded-full bg-violet-500/[0.04] blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <p className="text-xs font-medium uppercase tracking-[0.28em] text-violet-400 sm:text-sm">
            ABOUT ME
          </p>

          <h2 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl lg:text-4xl">
            More than just
            <span className="text-violet-400"> code.</span>
          </h2>
        </motion.div>

        {/* Content */}
        <div className="mt-12 grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          {/* LEFT */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="max-w-xl"
          >
            <p className="text-base leading-7 text-gray-300 sm:text-[17px] sm:leading-8">
              I'm a B.Tech student pursuing Information Technology who enjoys
              understanding how things work and turning that understanding into
              something useful. Over time, I've found myself drawn to building
              web applications, experimenting with technologies, and learning by
              actually creating things.
            </p>

            <p className="mt-7 text-base leading-7 text-gray-400 sm:text-[17px] sm:leading-8">
              Alongside development, I practice Java and Data Structures &
              Algorithms, which gives me a different way to approach problems. I
              enjoy the contrast between designing something people can interact
              with and working through the logic that makes it work.
            </p>
          </motion.div>
          {/* RIGHT PROFILE */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            viewport={{ once: true }}
            className="space-y-2"
          >
            {/* Education */}
            <div className="group border-b border-white/10 py-4 transition-all duration-300 hover:border-violet-400/40">
              <div className="flex items-start justify-between gap-6">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.22em] text-gray-500">
                    Education
                  </p>

                  <h3 className="mt-3 text-lg font-semibold text-white">
                    B.Tech — Information Technology
                  </h3>

                  <p className="mt-2 text-sm text-gray-400">
                    Institute of Technology and Management, Gwalior
                  </p>
                </div>
              </div>
            </div>

            {/* Current Focus */}
            <div className="group border-b border-white/10 py-4 transition-all duration-300 hover:border-violet-400/40">
              <div className="flex items-start justify-between gap-6">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.22em] text-gray-500">
                    Current Focus
                  </p>

                  <h3 className="mt-3 text-lg font-semibold text-white">
                    Full Stack Development
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-gray-400">
                    React, JavaScript, Node.js, APIs and database-driven
                    applications.
                  </p>
                </div>
              </div>
            </div>

            {/* Problem Solving */}
            <div className="group border-b border-white/10 py-4 transition-all duration-300 hover:border-violet-400/40">
              <div className="flex items-start justify-between gap-6">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.22em] text-gray-500">
                    Problem Solving
                  </p>

                  <h3 className="mt-3 text-lg font-semibold text-white">
                    Java + DSA
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-gray-400">
                    Practicing algorithms and data structures through consistent
                    problem solving.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default About;
