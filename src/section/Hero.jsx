import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import heroImage from "../assets/hero.png";

function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-black text-white"
    >
      {/* Soft background glow */}
      <div className="pointer-events-none absolute left-[45%] top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-500/[0.06] blur-[130px]" />

      <div className="relative mx-auto flex min-h-screen max-w-7xl items-center px-5 py-20 sm:px-10 sm:py-24 lg:px-12">
        <div className="grid w-full min-w-0 items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
          {/* LEFT CONTENT */}
          <div className="order-2 min-w-0 lg:order-1">
            {/* Greeting */}
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="max-w-2xl text-2xl font-semibold leading-tight tracking-tight sm:text-3xl lg:text-4xl"
            >
              Hi, I'm <span className="text-violet-400">Aditi Upadhyay.</span>
            </motion.h1>

            {/* Role */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="mt-4 max-w-full text-lg font-medium leading-7 text-gray-200 sm:text-2xl"
            >
              Software Developer & Full Stack Developer
            </motion.h2>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="mt-5 max-w-xl text-sm font-medium leading-7 text-gray-400 sm:text-lg sm:leading-8"
            >
              I enjoy taking an idea, figuring out how it could work, and
              turning it into something real. I like exploring new technologies,
              experimenting with different ways of building things, and learning
              through every project I work on.
            </motion.p>

            {/* BUTTONS */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="mt-7 flex flex-wrap gap-3 sm:gap-4"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-black transition-all duration-300 hover:-translate-y-1 hover:bg-violet-400 sm:px-6"
              >
                View Projects
                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:border-violet-400 hover:bg-violet-400/10 sm:px-6"
              >
                Let's Talk
              </a>
            </motion.div>

            {/* SOCIAL LINKS */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="mt-6 flex items-center gap-5 sm:gap-6"
            >
              <a
                href="https://github.com/AditiUpadhyay04"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-gray-400 transition-colors duration-300 hover:text-violet-400"
              >
                GitHub ↗
              </a>

              <a
                href="https://www.linkedin.com/in/aditi-upadhyay-b84779332/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-gray-400 transition-colors duration-300 hover:text-violet-400"
              >
                LinkedIn ↗
              </a>
            </motion.div>
          </div>

          {/* RIGHT PHOTO */}
          <motion.div
            initial={{ opacity: 0, x: 35, scale: 0.97 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.15 }}
            className="order-1 flex min-w-0 justify-center lg:order-2 lg:justify-end"
          >
            <div className="relative w-full max-w-[340px] sm:max-w-[550px] lg:max-w-none">
              {/* Soft glow */}
              <div className="absolute inset-6 rounded-[2.5rem] bg-violet-500/15 blur-3xl" />

              {/* Photo */}
              <div
                className="
      relative
      h-[340px]
      w-full
      overflow-hidden
      rounded-[2rem]
      border
      border-white/10
      bg-white/[0.03]
      shadow-2xl
      sm:h-[500px]
      sm:rounded-[2.5rem]
      lg:h-[550px]
    "
              >
                <img
                  src={heroImage}
                  alt="Aditi Upadhyay"
                  className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
