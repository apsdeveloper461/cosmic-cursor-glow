
import React from 'react';
import { Project } from '@/types/project';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Dialog, DialogTrigger } from './ui/dialog';
import ProjectDialog from './ProjectDialog';

interface ProjectCardProps {
  project: Project;
  index: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index }) => {
  return (
    <Dialog>
      <div 
        className="group relative overflow-hidden rounded-xl glass-card card-hover border-animated animate-fade-in-up"
        style={{ animationDelay: `${index * 0.1}s` }}
      >
        <div className="relative aspect-video w-full overflow-hidden rounded-t-xl">
          {project.media && project.media[0] && (
            <img 
              src={project.media[0].type === 'youtube' && project.media[0].thumbnail 
                ? project.media[0].thumbnail 
                : project.media[0].url}
              alt={project.title}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        </div>
        
        <div className="p-5">
          <h3 className="text-xl font-semibold bg-gradient-to-r from-primary to-purple-400 bg-clip-text text-transparent group-hover:from-purple-400 group-hover:to-primary transition-all duration-300">{project.title}</h3>
          <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{project.description}</p>
          
          <div className="mt-4 flex flex-wrap gap-2">
            {project.technologies.slice(0, 3).map((tech, index) => (
              <Badge key={index} variant="secondary" className="px-2 py-0 text-xs shimmer">
                {tech}
              </Badge>
            ))}
            {project.technologies.length > 3 && (
              <Badge variant="outline" className="px-2 py-0 text-xs">
                +{project.technologies.length - 3} more
              </Badge>
            )}
          </div>
          
          <div className="mt-4 flex justify-end">
            <DialogTrigger asChild>
              <Button variant="secondary" size="sm" className="group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                View Project
              </Button>
            </DialogTrigger>
          </div>
        </div>
      </div>
      <ProjectDialog project={project} />
    </Dialog>
  );
};

export default ProjectCard;
