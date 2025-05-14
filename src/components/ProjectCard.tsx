
import React from 'react';
import { Project } from '@/types/project';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Dialog, DialogTrigger } from './ui/dialog';
import ProjectDialog from './ProjectDialog';

interface ProjectCardProps {
  project: Project;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  return (
    <Dialog>
      <div className="group relative overflow-hidden rounded-xl border border-border/40 bg-card transition-all hover:shadow-lg">
        <div className="relative aspect-video w-full overflow-hidden">
          {project.media && project.media[0] && (
            <img 
              src={project.media[0].type === 'youtube' && project.media[0].thumbnail 
                ? project.media[0].thumbnail 
                : project.media[0].url}
              alt={project.title}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
        </div>
        
        <div className="p-4">
          <h3 className="text-xl font-semibold">{project.title}</h3>
          <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{project.description}</p>
          
          <div className="mt-4 flex flex-wrap gap-2">
            {project.technologies.slice(0, 3).map((tech, index) => (
              <Badge key={index} variant="secondary" className="px-2 py-0 text-xs">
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
              <Button variant="secondary" size="sm">View Project</Button>
            </DialogTrigger>
          </div>
        </div>
      </div>
      <ProjectDialog project={project} />
    </Dialog>
  );
};

export default ProjectCard;
