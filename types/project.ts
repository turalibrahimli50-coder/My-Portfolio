export interface Technology {
  src: string;
  alt: string;
}

export interface Project {
  tag: string;
  title: string;
  desc: string;
  technologies: Technology[];
  projectUrl: string;
  imageSrc: string;
  imageAlt: string;
}
