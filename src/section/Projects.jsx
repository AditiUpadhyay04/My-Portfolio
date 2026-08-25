import { useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect } from "react";

import projects from "../data/projects";

function Projects() {
  useEffect(() => {
    const timers = projects.map((project, index) => {
      const images = project.images || [project.image];

      if (images.length <= 1) return null;

      return setInterval(() => {
        setCurrentImages((prev) => ({
          ...prev,
          [index]: ((prev[index] ?? 0) + 1) % images.length,
        }));
      }, 5000);
    });

    return () => {
      timers.forEach((timer) => {
        if (timer) clearInterval(timer);
      });
    };
  }, []);
  const [currentImages, setCurrentImages] = useState({});

  const changeImage = (projectIndex, direction, totalImages) => {
    setCurrentImages((prev) => {
      const currentIndex = prev[projectIndex] ?? 0;

      const nextIndex =
        direction === "next"
          ? (currentIndex + 1) % totalImages
          : (currentIndex - 1 + totalImages) % totalImages;

      return {
        ...prev,
        [projectIndex]: nextIndex,
      };
    });
  };

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-black px-6 py-28 text-white sm:px-10 lg:px-12"
    >
      {/* Soft background glow */}
      <div className="pointer-events-none absolute left-1/3 top-1/4 h-[450px] w-[450px] rounded-full bg-violet-500/[0.04] blur-[140px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <p className="text-xs font-medium uppercase tracking-[0.28em] text-violet-400 sm:text-sm">
            PROJECTS
          </p>

          <h2 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl lg:text-4xl">
            Things I've <span className="text-violet-400">built.</span>
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-8 text-gray-400 sm:text-lg">
            A selection of projects where I experimented, solved problems, and
            turned ideas into working applications.
          </p>
        </motion.div>

        {/* Projects */}
        <div className="mt-16 space-y-20">
          {projects.map((project, index) => {
            // Supports both old `image` and new `images`
            const images = project.images || [project.image];

            const activeImage = currentImages[index] ?? 0;

            return (
              <motion.article
                key={project.name}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.1,
                }}
                viewport={{ once: true }}
                className="group"
              >
                <div
                  className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${
                    index % 2 !== 0 ? "lg:[&>*:first-child]:order-2" : ""
                  }`}
                >
                  {/* PROJECT IMAGE */}
                  <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02]">
                    {/* Violet hover overlay */}
                    <div className="pointer-events-none absolute inset-0 z-10 bg-violet-500/0 transition-colors duration-500 group-hover:bg-violet-500/[0.04]" />

                    {/* Image */}
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={images[activeImage]}
                        src={images[activeImage]}
                        alt={`${project.name} screenshot ${activeImage + 1}`}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.35, ease: "easeInOut" }}
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                        }}
                        className="h-[300px] w-full object-contain bg-[#08080c] sm:h-[380px]"
                      />
                    </AnimatePresence>

                    {/* Image number */}
                    <span className="absolute right-5 top-5 z-20 rounded-full border border-white/10 bg-black/60 px-3 py-1 text-xs text-gray-300 backdrop-blur-md">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    {/* Navigation arrows */}
                    {images.length > 1 && (
                      <>
                        <button
                          type="button"
                          aria-label="Previous image"
                          onClick={() =>
                            changeImage(index, "prev", images.length)
                          }
                          className="absolute left-4 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white opacity-0 backdrop-blur-md transition-all duration-300 hover:border-violet-400 hover:bg-violet-500/20 group-hover:opacity-100"
                        >
                          <ArrowLeft size={16} />
                        </button>

                        <button
                          type="button"
                          aria-label="Next image"
                          onClick={() =>
                            changeImage(index, "next", images.length)
                          }
                          className="absolute right-4 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white opacity-0 backdrop-blur-md transition-all duration-300 hover:border-violet-400 hover:bg-violet-500/20 group-hover:opacity-100"
                        >
                          <ArrowRight size={16} />
                        </button>

                        {/* Small image indicator */}
                        <div className="absolute bottom-4 left-1/2 z-20 -translate-x-1/2 rounded-full border border-white/10 bg-black/60 px-3 py-1 text-xs text-gray-300 backdrop-blur-md">
                          {String(activeImage + 1).padStart(2, "0")} /{" "}
                          {String(images.length).padStart(2, "0")}
                        </div>
                      </>
                    )}
                  </div>

                  {/* PROJECT INFO */}
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.2em] text-violet-400">
                      Featured Project
                    </p>

                    <h3 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                      {project.name}
                    </h3>

                    <p className="mt-5 max-w-xl text-base leading-8 text-gray-400 sm:text-lg">
                      {project.description}
                    </p>

                    {/* Technologies */}
                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-violet-400/30 bg-violet-400/[0.07] px-3.5 py-1.5 text-xs font-medium text-gray-300 transition-colors duration-300 hover:border-violet-400 hover:text-white"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Features */}
                    <ul className="mt-7 space-y-2">
                      {project.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-3 text-sm text-gray-400"
                        >
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-violet-400" />
                          {feature}
                        </li>
                      ))}
                    </ul>

                    {/* Links */}
                    <div className="mt-8 flex flex-wrap gap-5">
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          className="group/link inline-flex items-center gap-2 text-sm font-medium text-white transition-colors duration-300 hover:text-violet-400"
                        >
                          GitHub
                          <ArrowUpRight
                            size={15}
                            className="transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                          />
                        </a>
                      )}

                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noreferrer"
                          className="group/link inline-flex items-center gap-2 text-sm font-medium text-white transition-colors duration-300 hover:text-violet-400"
                        >
                          Live Demo
                          <ArrowUpRight
                            size={15}
                            className="transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                          />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Projects;
