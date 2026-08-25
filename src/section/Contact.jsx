import { motion } from "framer-motion";
import { ArrowUpRight, Mail, Phone } from "lucide-react";

function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-black px-6 py-24 text-white sm:px-10 lg:px-12"
    >
      {/* Soft background glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/4 h-[450px] w-[450px] -translate-x-1/2 rounded-full bg-violet-500/[0.04] blur-[140px]" />

      <div className="relative mx-auto max-w-6xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-sm font-medium uppercase tracking-[0.28em] text-violet-400">
            Contact
          </p>

          <h2 className="mt-5 text-2xl font-semibold tracking-tight sm:text-3xl lg:text-4xl">
            Let's <span className="text-violet-400">connect.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-400 sm:text-lg">
            I'm open to internships, full-time opportunities, collaborations,
            and interesting projects.
          </p>
        </motion.div>

        {/* Contact Details */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          viewport={{ once: true }}
          className="mt-14"
        >
          <div className="flex flex-col items-start justify-between gap-8 border-y border-white/10 py-8 sm:flex-row sm:items-center">
            {/* Email + Phone */}
            <div className="flex items-start gap-4">
              {/* Email Icon */}
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.03]">
                <Mail size={18} className="text-gray-300" />
              </span>

              {/* Contact Information */}
              <div>
                <p className="text-left text-xs uppercase tracking-[0.18em] text-gray-500">
                  Email me
                </p>

                {/* Email */}
                <a
                  href="mailto:aditiupadhyay102@gmail.com"
                  className="mt-1 block text-sm font-medium text-white transition-colors duration-300 hover:text-violet-400 sm:text-base"
                >
                  aditiupadhyay102@gmail.com
                </a>

                {/* Phone */}
                <a
                  href="tel:+919201463848"
                  className="mt-4 flex items-center gap-3 text-sm font-medium text-gray-400 transition-colors duration-300 hover:text-violet-400 sm:text-base"
                >
                  <Phone size={17} />
                  <span>+91 9201463848</span>
                </a>
              </div>
            </div>

            {/* Get in Touch */}
            <motion.a
              href="mailto:aditiupadhyay102@gmail.com"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-3 rounded-full bg-white px-5 py-3 text-sm font-medium text-black transition-colors duration-300 hover:bg-gray-200"
            >
              Get in touch
              <ArrowUpRight size={17} />
            </motion.a>
          </div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.45 }}
            viewport={{ once: true }}
            className="flex justify-center gap-3 pt-6"
          >
            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/aditi-upadhyay-b84779332/"
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.02] px-5 py-2.5 text-sm font-medium text-gray-300 transition-all duration-300 hover:border-violet-400/40 hover:bg-violet-400/[0.06] hover:text-white"
            >
              <span>LinkedIn</span>

              <ArrowUpRight
                size={15}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>

            {/* GitHub */}
            <a
              href="https://github.com/AditiUpadhyay04"
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.02] px-5 py-2.5 text-sm font-medium text-gray-300 transition-all duration-300 hover:border-violet-400/40 hover:bg-violet-400/[0.06] hover:text-white"
            >
              <span>GitHub</span>

              <ArrowUpRight
                size={15}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default Contact;
