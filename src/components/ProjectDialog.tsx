
import React, { useState } from 'react';
import { Project } from '@/types/project';
import { DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { ArrowLeft, ArrowRight, Github, ExternalLink } from 'lucide-react';
import { AspectRatio } from './ui/aspect-ratio';
import { cn } from '@/lib/utils';

interface ProjectDialogProps {
  project: Project;
}

const ProjectDialog: React.FC<ProjectDialogProps> = ({ project }) => {
  const [activeMediaIndex, setActiveMediaIndex] = useState(0);
  const activeMedia = project.media[activeMediaIndex];

  const handlePrevious = () => {
    setActiveMediaIndex((prev) => (prev === 0 ? project.media.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveMediaIndex((prev) => (prev === project.media.length - 1 ? 0 : prev + 1));
  };

  return (
    <DialogContent className="sm:max-w-3xl glass-card animate-fade-in border-animated overflow-hidden">
      <DialogHeader>
        <DialogTitle className="text-2xl md:text-3xl bg-gradient-to-r from-primary to-purple-400 bg-clip-text text-transparent">{project.title}</DialogTitle>
        <DialogDescription className="text-muted-foreground">
          {project.description}
        </DialogDescription>
      </DialogHeader>

      <div className="mt-4">
        <div className="relative overflow-hidden rounded-lg">
          <AspectRatio ratio={16 / 9} className="bg-muted">
            {activeMedia && (
              activeMedia.type === 'youtube' ? (
                <iframe
                  src={`${activeMedia.url}?autoplay=0`}
                  title={`${project.title} preview`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full"
                />
              ) : (
                <img 
                  src={activeMedia.url} 
                  alt={`${project.title} preview`}
                  className="h-full w-full object-cover transition-all duration-300 hover:scale-105"
                />
              )
            )}
          </AspectRatio>

          {project.media.length > 1 && (
            <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
              {project.media.map((_, index) => (
                <button
                  key={index}
                  className={cn(
                    "h-2 w-8 rounded-full transition-all",
                    index === activeMediaIndex 
                      ? "bg-primary" 
                      : "bg-primary/30 hover:bg-primary/50"
                  )}
                  onClick={() => setActiveMediaIndex(index)}
                />
              ))}
            </div>
          )}

          {project.media.length > 1 && (
            <>
              <Button 
                variant="secondary" 
                size="icon" 
                className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full opacity-70 hover:opacity-100 bg-black/30 hover:bg-black/50 text-white"
                onClick={handlePrevious}
              >
                <ArrowLeft className="h-4 w-4" />
              </Button>
              <Button 
                variant="secondary" 
                size="icon" 
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full opacity-70 hover:opacity-100 bg-black/30 hover:bg-black/50 text-white"
                onClick={handleNext}
              >
                <ArrowRight className="h-4 w-4" />
              </Button>
            </>
          )}
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.technologies.map((tech, index) => (
            <Badge key={index} variant="secondary" className="shimmer">
              {tech}
            </Badge>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-4">
          {project.link && (
            <Button asChild className="animate-shimmer">
              <a href={project.link} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="mr-2 h-4 w-4" />
                View Live Site
              </a>
            </Button>
          )}
          {project.github && (
            <Button variant="outline" asChild className="backdrop-blur-sm hover:bg-primary hover:text-white transition-all duration-300">
              <a href={project.github} target="_blank" rel="noopener noreferrer">
                <Github className="mr-2 h-4 w-4" />
                View Source
              </a>
            </Button>
          )}
        </div>
      </div>
    </DialogContent>
  );
};

export default ProjectDialog;
