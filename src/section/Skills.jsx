import {
  FaJs,
  FaNodeJs,
  FaReact,
  FaDatabase,
  FaTools,
  FaServer,
  FaLock,
  FaGithub,
  FaCode,
  FaBrain,
  FaPython,
  FaCss3Alt,
} from "react-icons/fa";

export const Skills = () => {
  const skills = [
    { name: "JavaScript", icon: <FaJs className="w-6 h-6" /> },
    { name: "C++", icon: <FaCode className="w-6 h-6" /> },
    { name: "Python", icon: <FaPython className="w-6 h-6" /> },
    { name: "Node.js", icon: <FaNodeJs className="w-6 h-6" /> },
    { name: "React", icon: <FaReact className="w-6 h-6" /> },
    { name: "MongoDB", icon: <FaDatabase className="w-6 h-6" /> },
    { name: "Redis", icon: <FaDatabase className="w-6 h-6" /> },
    { name: "RabbitMQ", icon: <FaServer className="w-6 h-6" /> },
    { name: "CI/CD", icon: <FaTools className="w-6 h-6" /> },
    { name: "Tailwind CSS", icon: <FaCss3Alt className="w-6 h-6" /> },
    { name: "RESTful APIs", icon: <FaServer className="w-6 h-6" /> },
    { name: "JWT OAuth", icon: <FaLock className="w-6 h-6" /> },
    { name: "Git & GitHub", icon: <FaGithub className="w-6 h-6" /> },
    { name: "Competitive Programming", icon: <FaCode className="w-6 h-6" /> },
    {
      name: "Data Structures & Algorithms (DSA)",
      icon: <FaBrain className="w-6 h-6" />,
    },

    // AI / RAG
    // AI / RAG
    { name: "RAG", icon: <FaBrain className="w-6 h-6" /> },
    { name: "LangChain", icon: <FaCode className="w-6 h-6" /> },
    { name: "LangGraph", icon: <FaCode className="w-6 h-6" /> },
    { name: "ChromaDB", icon: <FaDatabase className="w-6 h-6" /> },
  ];

  return (
    <section id="skills" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto mb-16 text-center">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in"></span>
          <h2 className=" text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground ">
            Skills & Technologies
          </h2>
          <p className="text-muted-foreground animate-fade-in animation-delay-200">
            These are the technologies and tools I use to build scalable web
            applications and solve challenging coding problems.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {skills.map((skill, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center gap-2 p-4 bg-surface/50 rounded-xl shadow hover:shadow-lg transition duration-300 animate-fade-in"
              style={{ animationDelay: `${(idx + 1) * 100}ms` }}
            >
              {skill.icon && <div className="text-primary">{skill.icon}</div>}
              <span className="text-sm text-muted-foreground text-center">
                {skill.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
