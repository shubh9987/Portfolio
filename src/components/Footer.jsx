import { Github, Linkedin, Mail } from "lucide-react";

const CONTACT_EMAIL = "tyagishreyas448@gmail.com";
const GITHUB_URL = "https://github.com/shubh9987?tab=repositories";
const LINKEDIN_URL = "https://www.linkedin.com/in/shreyas-tyagi/";

export const Footer = () => {
  return (
    <footer className="py-8 px-4 border-t border-border relative">
      <div className="container mx-auto max-w-5xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Name and role */}
          <div className="text-center md:text-left">
            <p className="font-semibold text-lg">Shreyas Tyagi</p>

            <p className="text-sm text-muted-foreground mt-1">
              Full Stack Developer
            </p>
          </div>

          {/* Social links */}
          <div className="flex items-center gap-5">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <Github size={22} />
            </a>

            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <Linkedin size={22} />
            </a>

            <a
              href={`mailto:${CONTACT_EMAIL}`}
              aria-label="Email"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <Mail size={22} />
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-6 pt-6 border-t border-border text-center">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Shreyas Tyagi. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};