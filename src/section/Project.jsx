import { ArrowUpRight, Github } from "lucide-react";
import { AnimatedBorderButton } from "@/components/Animatedborderbutton.jsx";
const projects = [
  {
    title: "Servora – Microservices-Based Service Booking Platform",
    description:
      "Developed a scalable full-stack service booking platform using a microservices architecture with React, Node.js, Express, and MongoDB. Implemented JWT authentication, OTP-based signup with Redis caching, asynchronous email processing via RabbitMQ, API Gateway routing, and containerized services with Docker for improved scalability and reliability.",
    image: "/projects/servora.png",
    tags: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Redis",
      "RabbitMQ",
      "Docker",
      "JWT",
      "Microservices",
      "API Gateway",
    ],
    github: "https://github.com/jatinag2/Servora",
  },
  {
    title: "InterviewGenie -AI Mock Interview & Placement Platform ",
    description:
      "Built a scalable AI-driven interview preparation platform using REST APIs and MongoDB, integrating Google Gemini API with prompt engineering to generate technical and behavioral interview questions, provide resume-based analysis, match scoring, and personalized skill-gap feedback.",
    image: "/projects/interviewgenie.png",
    tags: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "React",
      "Tailwind CSS",
      "Google Gemini API",
      "AI Interview System",
      "Prompt Engineering",
      "REST API",
      "JWT Authentication",
    ],
    link: "https://interview-ai-frontend-eight.vercel.app/",
    github: "https://github.com/jatinag2/interview-ai-backend",
  },
  {
    title: "Project Management Backend API",
    description:
      "A collaborative workspace for teams with creating project ,task tracking, and integrations.",
    image: "/projects/projectmanagement.png",
    tags: ["Rest API", "Javascript", "NodeJS", "JWT", "MongoDB Atlas"],
    github: "https://github.com/jatinag2/project-management-backend",
  },
  {
    title: "Prescripto - Hospital Management System",
    description:
      "A full-stack hospital management system that streamlines healthcare operations from patient registration to medical record management. Features include appointment scheduling, prescription handling, patient and staff management, and real-time medical data tracking. Built with a robust backend API and a responsive frontend interface, ensuring secure, efficient, and seamless interaction across hospital departments.",
    image: "/projects/hospitalmanagement.png",
    tags: ["Node.js", "React", "MongoDB", "Tailwind", "Rest API", "Javascript"],
    github: "https://github.com/jatinag2/Docify",
  },

  {
    title: "TrackFlow – Real-Time Device Tracking System",
    description:
      "Built a real-time device tracking system using GPS and Socket.IO to monitor live device locations with instant updates, interactive maps, route visualization, and secure user authentication. Developed scalable REST APIs for efficient real-time communication and device tracking.",
    image: "/projects/realtime_device_track.png",
    tags: [
      "Real-Time Tracking",
      "GPS Tracking",
      "Socket.IO",
      "Node.js",
      "Express.js",
      "React",
      "REST API",
      "JWT Authentication",
    ],
    github: "https://github.com/jatinag2/realtime_device_track",
  },
  {
    title: "Adaptive RAG Pipeline – Self-Correcting AI Agent",
    description:
      "Built a self-correcting Retrieval-Augmented Generation system using LangGraph and Google Gemini with a cyclic state graph for intelligent query routing, context-aware document grading, automated query rewriting, and hallucination detection via ChromaDB vector store.",
    image: "/projects/adaptive_rag.png",
    tags: [
      "RAG",
      "LangGraph",
      "LangChain",
      "Google Gemini",
      "ChromaDB",
      "Vector Database",
      "Python",
      "Prompt Engineering",
    ],
    github: "https://github.com/jatinag2/Adaptive-RAG",
  },
  {
    title: "GPT Decoder-Only Transformer – Built from Scratch",
    description:
      "Implemented a character-level GPT-style decoder-only Transformer from scratch in PyTorch with multi-head causal self-attention, positional embeddings, LayerNorm, and residual connections. Trained a 3.26M-parameter model on Tiny Shakespeare using AdamW with mixed-precision training (AMP).",
    image: "/projects/gpt_decoder.png",
    tags: [
      "PyTorch",
      "Transformers",
      "Deep Learning",
      "NLP",
      "Self-Attention",
      "Language Model",
      "Python",
    ],
    github: "https://github.com/jatinag2/gpt-decoder-only",
  },
];

export const Project = () => {
  return (
    <section id="projects" className="py-32 relative overflow-hidden">
      {/* Bg glows */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-highlight/5 rounded-full blur-3xl" />
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mx-auto max-w-3xl mb-16">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">
            Featured Work
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
            Projects that
            <span className="font-serif italic font-normal text-white">
              {" "}
              make an impact.
            </span>
          </h2>
          <p className="text-muted-foreground animate-fade-in animation-delay-200">
            A selection of my recent work, from complex web applications to
            innovative tools that solve real-world problems.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="group glass rounded-2xl overflow-hidden animate-fade-in md:row-span-1"
              style={{ animationDelay: `${(idx + 1) * 100}ms` }}
            >
              {/* Image */}
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div
                  className="absolute inset-0 
                bg-gradient-to-t from-card via-card/50
                 to-transparent opacity-60"
                />
                {/* Overlay Links */}
                <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {project.link && (
                    <a
                      href={project.link}
                      className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all"
                    >
                      <ArrowUpRight className="w-5 h-5" />
                    </a>
                  )}
                  <a
                    href={project.github}
                    className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                <div className="flex items-start justify-between">
                  <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <ArrowUpRight
                    className="w-5 h-5 
                  text-muted-foreground group-hover:text-primary
                   group-hover:translate-x-1 
                   group-hover:-translate-y-1 transition-all"
                  />
                </div>
                <p className="text-muted-foreground text-sm">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIdx) => (
                    <span
                      key={tagIdx}
                      className="px-4 py-1.5 rounded-full bg-surface text-xs font-medium border border-border/50 text-muted-foreground hover:border-primary/50 hover:text-primary transition-all duration-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All CTA */}
        <div className="text-center mt-12 animate-fade-in animation-delay-500">
          <AnimatedBorderButton
            onClick={() => {
              window.open("https://github.com/jatinag2", "_blank");
            }}
          >
            View All Projects
            <ArrowUpRight className="w-5 h-5" />
          </AnimatedBorderButton>
        </div>
      </div>
    </section>
  );
};
