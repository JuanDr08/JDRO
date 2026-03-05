export interface TechItem {
  name: string;
  logo: string;
  category: 'backend' | 'frontend' | 'devops' | 'cloud' | 'database';
}

export const techStack: TechItem[] = [
  { name: 'NestJS', logo: '/images/logos/nestjs.svg', category: 'backend' },
  { name: 'TypeScript', logo: '/images/logos/typescript.svg', category: 'backend' },
  { name: 'Angular', logo: '/images/logos/angular.svg', category: 'frontend' },
  { name: 'Next.js', logo: '/images/logos/nextjs.svg', category: 'frontend' },
  { name: 'Docker', logo: '/images/logos/docker.svg', category: 'devops' },
  { name: 'Nginx', logo: '/images/logos/nginx.svg', category: 'devops' },
  { name: 'Cloudflare', logo: '/images/logos/cloudflare.svg', category: 'devops' },
  { name: 'AWS', logo: '/images/logos/aws.svg', category: 'cloud' },
  { name: 'Digital Ocean', logo: '/images/logos/digitalocean.svg', category: 'cloud' },
  { name: 'Redis', logo: '/images/logos/redis.svg', category: 'database' },
  { name: 'MongoDB', logo: '/images/logos/mongodb.svg', category: 'database' },
  { name: 'MySQL', logo: '/images/logos/mysql.svg', category: 'database' },
];

export const techTags = ['NestJS', 'TypeScript', 'Angular', 'Next.js', 'Docker', 'Nginx', 'Cloudflare', 'AWS', 'Redis', 'MongoDB'];
