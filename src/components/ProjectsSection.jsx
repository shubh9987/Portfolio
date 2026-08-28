import { ArrowRight, ExternalLink, Github } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "AI Finance Platform",
    description:
      "A full-stack AI-powered finance platform built with a Rust backend, designed to help users manage, analyze, and understand their financial activity.",
    image: "/projects/project1.png",
    tags: ["Rust", "Axum", "PostgreSQL", "AI", "Next.js"],
    demoUrl: "https://ai-finance-platform-sage.vercel.app/",
    githubUrl: "https://github.com/shubh9987/AI-Finance-Platform",
  },
  {
    id: 2,
    title: "YC Directory",
    description:
      "A full-stack startup discovery platform for exploring Y Combinator startups through structured company information, search, and a responsive user experience.",
    image: "/projects/project2.png",
    tags: ["React", "JavaScript", "API", "Database"],
    demoUrl: "https://yc-directory-v612-cx0b9jnmy-shubh9987s-projects.vercel.app/",
    githubUrl: "https://github.com/shubh9987/yc-directory",
  },
  {
    id: 3,
    title: "NoteVault",
    description:
      "A lightweight terminal-based note-taking application built with Go and Bubble Tea, supporting Markdown notes, editing, saving, and browsing.",
    image: "/projects/project3.png",
    tags: ["Go", "Bubble Tea", "TUI", "Markdown"],
    demoUrl: "#",
    githubUrl: "https://github.com/shubh9987/notevault",
  },
];

export const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Featured <span className="text-primary">Projects</span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          A selection of projects showcasing my work across full-stack
          development, backend engineering, AI, and systems programming.
        </p>

        {/* Project cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover"
            >
              {/* Project image */}
              <div className="h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={`${project.title} project screenshot`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              {/* Project content */}
              <div className="p-6">
                {/* Technology tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 text-xs font-medium border rounded-full bg-secondary text-secondary-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Title */}
                <h3 className="text-xl font-semibold mb-2">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-muted-foreground text-sm mb-5">
                  {project.description}
                </p>

                {/* Links */}
                <div className="flex justify-between items-center">
                  <div className="flex space-x-4">
                    {project.demoUrl !== "#" && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${project.title} live demo`}
                        className="text-foreground/80 hover:text-primary transition-colors duration-300"
                      >
                        <ExternalLink size={20} />
                      </a>
                    )}

                    {project.githubUrl !== "#" && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${project.title} source code`}
                        className="text-foreground/80 hover:text-primary transition-colors duration-300"
                      >
                        <Github size={20} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* GitHub CTA */}
        <div className="text-center mt-12">
          <a
            className="cosmic-button w-fit flex items-center mx-auto gap-2"
            target="_blank"
            rel="noopener noreferrer"
            href="https://github.com/shubh9987?tab=repositories"
          >
            Check My GitHub
            <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};