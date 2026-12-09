export type Job = {
  id: string;
  title: string;
  company: string;
  location: string;
  description: string;
  url: string;
  tags: string[];
  date?: string;
  salary?: string;
  salaryMin?: number;
  salaryMax?: number;
  workType: string[];
  source?: string;
};
