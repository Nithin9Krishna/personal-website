export type Skill = { name: string; level: number };
export type SkillGroup = { title: string; skills: Skill[] };
export type Project = {
  name: string;
  slug: string;
  description: string;
  language: string;
  stars: number;
  forks: number;
  featured: boolean;
  tags: string[];
  repoUrl: string;
  previewImage: string | null;
};
