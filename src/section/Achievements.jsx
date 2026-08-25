import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

function Achievements() {
  return (
    <section
      id="achievements"
      className="relative overflow-hidden bg-black px-6 py-28 text-white sm:px-10 lg:px-12"
    >
      {/* Soft background glow */}
      <div className="pointer-events-none absolute left-1/3 top-1/3 h-[420px] w-[420px] rounded-full bg-violet-500/[0.04] blur-[140px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <p className="text-xs font-medium uppercase tracking-[0.28em] text-violet-400 sm:text-sm">
            CODING PROFILE
          </p>

          <h2 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl lg:text-4xl">
            Problem solving
            <span className="text-violet-400"> in practice.</span>
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-8 text-gray-400 sm:text-lg">
            I regularly solve algorithmic problems to strengthen my
            understanding of data structures, algorithms, and logical
            problem-solving.
          </p>
        </motion.div>

        {/* LeetCode */}
        <motion.article
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          viewport={{ once: true }}
          whileHover={{ y: -4 }}
          className="group mt-16 border-t border-white/10 pt-8"
        >
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.7fr] lg:gap-20">
            {/* Left */}
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-gray-500">
                  CODING PLATFORM
                </p>

                <h3 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
                  LeetCode
                </h3>

                <p className="mt-2 text-violet-400">200+ Problems Solved</p>
              </div>

              <ArrowUpRight
                size={20}
                className="text-violet-400 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </div>

            {/* Right */}
            <div>
              <p className="max-w-3xl text-base leading-8 text-gray-400 sm:text-lg">
                Regularly solving problems on LeetCode using Java and SQL, with
                a focus on data structures, algorithms, database queries, and
                logical problem-solving.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {["Java", "DSA", "SQL", "Algorithms", "Problem Solving"].map(
                  (item) => (
                    <span
                      key={item}
                      className="rounded-full border border-violet-400/30 bg-violet-400/[0.07] px-3.5 py-1.5 text-xs font-medium text-gray-300 transition-colors duration-300 hover:border-violet-400 hover:text-white"
                    >
                      {item}
                    </span>
                  ),
                )}
              </div>

              <a
                href="https://leetcode.com/u/Aditi_Upadhyay04/"
                target="_blank"
                rel="noreferrer"
                className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-white transition-colors duration-300 hover:text-violet-400"
              >
                View LeetCode Profile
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

export default Achievements;
