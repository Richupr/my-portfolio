import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section 
      id="hero"
      className="min-h-screen flex flex-col justify-center items-center text-center relative overflow-hidden bg-gradient-to-br from-yellow-300 to-white dark:from-gray-950 dark:to-gray-900"
    >
      {/* Background Pattern */}
<div className="absolute inset-0 bg-[radial-gradient(#22c55e_1px,transparent_1px)] dark:bg-[radial-gradient(#4ade80_1px,transparent_1px)] bg-[length:30px_30px] opacity-40 pointer-events-none"></div>
      <div className="relative z-10 px-6 max-w-4xl mx-auto">
        
        {/* Greeting */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-cyan-600 dark:text-cyan-400 font-medium tracking-widest text-sm mb-4"
        >
          HELLO THERE 👋
        </motion.p>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 text-gray-900 dark:text-white"
        >
          Hi, I'm <span className="text-cyan-600">Richu Ajith</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-10"
        >
          Frontend Developer crafting beautiful, interactive, and responsive web experiences 
          with <span className="font-medium text-cyan-600">React</span>.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <a
            href="#projects"
            aria-label="View my projects"
            className="px-8 py-4 bg-cyan-600 hover:bg-cyan-700 text-white font-semibold rounded-2xl transition-all duration-300 flex items-center gap-2 text-lg"
          >
            View My Projects →
          </a>

          <a
            href="#contact"
            aria-label="Contact me"
            className="px-8 py-4 border-2 border-gray-800 dark:border-white hover:bg-gray-900 hover:text-white dark:hover:bg-white dark:hover:text-gray-900 font-semibold rounded-2xl transition-all duration-300 text-lg"
          >
            Get In Touch
          </a>
        </motion.div>

      </div>
    </section>
  );
}

// repository:(repo):master/main
//commit :saved project version
//branch: a seperate version to try new fearutes saefely 
//merge: combine changes from diffrent branches