import { motion } from "framer-motion";
import skills from "../data/skills";

function Skills() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-black px-6 py-28 text-white sm:px-10 lg:px-12"
    >
      {/* Soft background glow */}
      <div className="pointer-events-none absolute right-0 top-1/3 h-[400px] w-[400px] rounded-full bg-violet-500/[0.04] blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <p className="text-xs font-medium uppercase tracking-[0.28em] text-violet-400 sm:text-sm">
            SKILLS
          </p>

          <h2 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl lg:text-4xl">
            What I work with
            <span className="text-violet-400">.</span>
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-8 text-gray-400 sm:text-lg font-semibold">
            Technologies and tools I use while building projects, exploring
            ideas, and solving problems.
          </p>
        </motion.div>

        {/* Skills */}
        <div className="mt-12 space-y-5">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.category}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.08,
              }}
              viewport={{ once: true }}
              className="group"
            >
              {/* Category Heading */}
              <div className="flex items-center gap-4">
                <h3 className="text-xl font-medium tracking-tight text-white sm:text-2xl">
                  {skill.category}
                </h3>

                <div className="h-px flex-1 bg-white/10" />

              </div>

              {/* Skill Pills */}
              <div className="mt-5 flex flex-wrap gap-3">
                {skill.items.map((item) => (
                  <motion.span
                    key={item}
                    whileHover={{
                      y: -3,
                      scale: 1.03,
                    }}
                    transition={{ duration: 0.2 }}
                    className="cursor-default rounded-4xl border border-violet-400/40 bg-violet-400/[0.10] px-6 py-2.5 text-sm font-medium text-gray-200 transition-all duration-300 hover:border-violet-400 hover:bg-violet-400 hover:text-white hover:shadow-[0_0_20px_rgba(139,92,246,0.15)] sm:text-base"
                  >
                    {item}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
