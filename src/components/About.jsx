import { motion } from "framer-motion"
export default function About(){
    return(
        <section className="py-20 bg-gray-100 dark:bg-gray-900">
            <div className="max-w-5xl mx-auto px-6">
                <motion.h2
                initial={{opacity:0,y:50}}
                whileInView={{opacity:1,y:0}}
                className="text-4xl font-bold text-center mb-12">
                    About Me
                </motion.h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
                <motion.div
                    initial={{opacity:0,x:-50}}
                    whileInView={{opacity:1,x:0}}
                    className="space-y-6">
                    <p className="text-lg leading-loose">
                    I'm a passionate Frontend Developer with experience in building 
              modern, responsive web applications using React, Tailwind CSS, and Framer Motion. 
                    </p>
                    <p className="text-lg leading-relaxed">
              I love turning ideas into beautiful, interactive user interfaces. 
              Currently focusing on React ecosystem and exploring full-stack development.
                </p>
                     <div className="flex flex-wrap gap-3">
                         {['React', 'JavaScript', 'TypeScript', 'Tailwind', 'Framer Motion', 'Redux'].map((skill) => (
                         <span key={skill} className="px-4 py-2 bg-cyan-100 dark:bg-cyan-900 rounded-full text-sm font-medium">
                          {skill}
                        </span>
                         ))}
                    </div>
                </motion.div>

                <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="relative"
          >
            <img 
              src="/assets/richu.jpeg" 
              alt="Richu Ajith" 
              className="rounded-2xl shadow-2xl w-full"
            />
          </motion.div>

         </div>
            </div>
        </section>
    )
}
//line-height:1.5;(leading-relaxed)