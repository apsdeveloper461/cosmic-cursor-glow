
import React from 'react';
import ProjectCard from './ProjectCard';

// Sample project data - this would normally come from an API or database
const projects = [
  {
    id: "1",
    title: "E-Commerce Platform",
    description: "A full-featured e-commerce platform with product catalog, shopping cart, and secure checkout built with React and Node.js.",
    technologies: ["React", "Node.js", "Express", "MongoDB", "Stripe", "Redux"],
    media: [
      {
        type: "youtube" as const,
        url: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        thumbnail: "https://images.unsplash.com/photo-1611161356639-697cd55794e3?q=80&w=800&auto=format&fit=crop"
      },
      {
        type: "image" as const,
        url: "https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?q=80&w=1080&auto=format&fit=crop"
      }
    ],
    link: "https://example.com",
    github: "https://github.com/example/project",
    featured: true
  },
  {
    id: "2",
    title: "AI-Powered Task Manager",
    description: "Task management app that uses AI to prioritize tasks, suggest optimal work times, and provide productivity insights.",
    technologies: ["React", "TypeScript", "OpenAI API", "Firebase", "TailwindCSS"],
    media: [
      {
        type: "image" as const,
        url: "https://images.unsplash.com/photo-1517430816045-df4b7de11d1d?q=80&w=1080&auto=format&fit=crop"
      }
    ],
    link: "https://example.com/taskmanager",
    github: "https://github.com/example/taskmanager"
  },
  {
    id: "3",
    title: "Real-time Collaboration Tool",
    description: "A collaborative workspace for teams with document editing, video conferencing, and project management features.",
    technologies: ["Next.js", "Socket.io", "WebRTC", "PostgreSQL", "Docker"],
    media: [
      {
        type: "youtube" as const,
        url: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        thumbnail: "https://images.unsplash.com/photo-1573164574572-cb89e39749b4?q=80&w=800&auto=format&fit=crop"
      }
    ],
    github: "https://github.com/example/collab-tool"
  },
  {
    id: "4",
    title: "Fitness Tracking Mobile App",
    description: "Mobile application for tracking workouts, nutrition, and progress with personalized recommendations.",
    technologies: ["React Native", "GraphQL", "Node.js", "MongoDB", "AWS"],
    media: [
      {
        type: "image" as const,
        url: "https://images.unsplash.com/photo-1576678927484-cc907957088c?q=80&w=1080&auto=format&fit=crop"
      }
    ],
    link: "https://example.com/fitness-app"
  }
];

const ProjectsSection: React.FC = () => {
  return (
    <section id="projects" className="py-16 md:py-24 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 animated-gradient-bg dark:animated-bg-dark"></div>
      <div className="container px-4 md:px-6 relative">
        <div className="mb-12 text-center animate-fade-in-up">
          <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-primary to-purple-500 bg-clip-text text-transparent">My Projects</h2>
          <p className="mt-2 max-w-xl mx-auto text-muted-foreground">
            Showcasing my best work and technical expertise
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
