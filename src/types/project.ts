
export type ProjectMedia = {
  type: "youtube" | "image";
  url: string;
  thumbnail?: string;
};

export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  media: ProjectMedia[];
  link?: string;
  github?: string;
  featured?: boolean;
}
