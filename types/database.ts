export type Project = {
  id: string; title: string; slug: string; summary: string; description: string | null;
  category: string; technologies: string[]; image_url: string | null;
  github_url: string | null; demo_url: string | null; published: boolean; created_at: string;
};
export type Experience = {
  id: string; role: string; company: string; period: string; description: string;
  sort_order: number;
};
