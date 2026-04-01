import { motion } from "framer-motion";

const projects = [
  {
    title: "Project 1",
    desc: "E-commerce website built with React and Tailwind",
    tech: ["React", "Tailwind", "Redux"],
    link: "#",
    gradient: "bg-gradient-to-br from-pink-500 to-purple-600",
    badge:"bg-cyan-100 text-cyan-700 dark:bg-cyan-950 dark:text-cyan-300",
    linkColor:"text-cyan-600"
  },
  {
    title: "Project 2",
    desc: "Task management app with drag and drop functionality",
    tech: ["React", "TypeScript", "Framer Motion"],
    link: "#",
    gradient: "bg-gradient-to-br from-green-500 to-teal-600",
    badge:"bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300",
    linkColor:"text-green-600"
  },
  {
    title: "Project 3",
    desc: "Real-time chat application using Firebase",
    tech: ["React", "Firebase", "Tailwind"],
    link: "#",
    gradient: "bg-gradient-to-br from-yellow-500 to-orange-600",
    badge:"bg-yellow-100 text-yellow-700 dark:bg-yellow-950 dark:text-yellow-300",
    linkColor:"text-yellow-600"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 bg-white dark:bg-gray-950">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12">Featured Projects</h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-gray-50 dark:bg-gray-900 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300"
            >
                    {/* <div className="h-48 bg-linear-to-br from-cyan-500 to-blue-600 rounded-xl mb-6"></div> */}
                <div className={`h-48 ${project.gradient} rounded-xl mb-6`}></div>
              <h3 className="text-2xl font-semibold mb-3">{project.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">{project.desc}</p>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((t) => (
                  <span key={t} className={`text-xs px-3 py-1 ${project.badge} rounded-full`}>
                    {t}
                  </span>
                ))}
              </div>

              <a href={project.link} className={`font-medium hover:underline ${project.linkColor}`}>
                View Project →
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}