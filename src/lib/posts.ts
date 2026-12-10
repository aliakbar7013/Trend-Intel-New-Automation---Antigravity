import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { marked } from 'marked';

const postsDirectory = path.join(process.cwd(), 'content', 'posts');

export interface FAQItem {
  question: string;
  answer: string;
}

export interface TocItem {
  id: string;
  text: string;
}

export interface EligibilityRule {
  match?: string[];
  default?: boolean;
  status: string;
  tone: 'emerald' | 'cobalt' | 'amber';
  summary: string;
}

export interface EligibilityCheckerConfig {
  title: string;
  steps: { label: string; options: string[] }[];
  rules: EligibilityRule[];
}

export interface KeyMetrics {
  feeOrRate?: string;
  waiverCondition?: string;
  keyLimit?: string;
}

export interface PostMeta {
  slug: string;
  title: string;
  description: string;
  date: string;
  updatedAt: string;
  category: string;
  cluster: string;
  bankOrTag: string;
  image?: string;
  keyMetrics?: KeyMetrics;
  eligibilityChecker?: EligibilityCheckerConfig;
  tags: string[];
  keywords: string[];
  sources: string[];
  faqs: FAQItem[];
}

export interface Post extends PostMeta {
  contentHtml: string;
  headings: TocItem[];
}

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

export function getAllPosts(): PostMeta[] {
  if (!fs.existsSync(postsDirectory)) return [];
  const fileNames = fs.readdirSync(postsDirectory).filter((f) => f.endsWith('.md'));

  const posts = fileNames.map((fileName) => {
    const fullPath = path.join(postsDirectory, fileName);
    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const { data } = matter(fileContents);

    return {
      slug: (data.slug as string) || fileName.replace(/\.md$/, ''),
      title: (data.title as string) || 'Untitled',
      description: (data.description as string) || '',
      date: (data.date as string) || '',
      updatedAt: (data.updatedAt as string) || (data.date as string) || '',
      category: (data.category as string) || 'Banking Rules',
      cluster: (data.cluster as string) || 'bank-fees',
      bankOrTag: (data.bank_or_tag as string) || (data.tags?.[0] as string) || 'Chase',
      image: (data.image as string) || undefined,
      keyMetrics: (data.keyMetrics as KeyMetrics) || undefined,
      eligibilityChecker: (data.eligibilityChecker as EligibilityCheckerConfig) || undefined,
      tags: Array.isArray(data.tags) ? data.tags : [],
      keywords: Array.isArray(data.keywords) ? data.keywords : [],
      sources: Array.isArray(data.sources) ? data.sources : [],
      faqs: Array.isArray(data.faqs) ? data.faqs : [],
    };
  });

  return posts.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPostBySlug(slug: string): Post | null {
  if (!fs.existsSync(postsDirectory)) return null;
  const fileNames = fs.readdirSync(postsDirectory).filter((f) => f.endsWith('.md'));

  for (const fileName of fileNames) {
    const fullPath = path.join(postsDirectory, fileName);
    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const { data, content } = matter(fileContents);
    const postSlug = (data.slug as string) || fileName.replace(/\.md$/, '');

    if (postSlug === slug) {
      const headings: TocItem[] = [];
      const renderer = new marked.Renderer();
      renderer.heading = ({ tokens, depth }) => {
        const text = tokens.map((t) => ('text' in t ? t.text : '')).join('');
        const id = slugifyHeading(text);
        if (depth === 2) {
          headings.push({ id, text });
        }
        return `<h${depth} id="${id}">${text}</h${depth}>`;
      };

      const contentHtml = marked.parse(content, { async: false, renderer }) as string;

      return {
        slug: postSlug,
        title: (data.title as string) || 'Untitled',
        description: (data.description as string) || '',
        date: (data.date as string) || '',
        updatedAt: (data.updatedAt as string) || (data.date as string) || '',
        category: (data.category as string) || 'Banking Rules',
        cluster: (data.cluster as string) || 'bank-fees',
        bankOrTag: (data.bank_or_tag as string) || (data.tags?.[0] as string) || 'Chase',
        image: (data.image as string) || undefined,
        keyMetrics: (data.keyMetrics as KeyMetrics) || undefined,
        eligibilityChecker: (data.eligibilityChecker as EligibilityCheckerConfig) || undefined,
        tags: Array.isArray(data.tags) ? data.tags : [],
        keywords: Array.isArray(data.keywords) ? data.keywords : [],
        sources: Array.isArray(data.sources) ? data.sources : [],
        faqs: Array.isArray(data.faqs) ? data.faqs : [],
        contentHtml,
        headings,
      };
    }
  }

  return null;
}

export function getRelatedPosts(cluster: string, currentSlug: string, limit = 3): PostMeta[] {
  return getAllPosts()
    .filter((p) => p.slug !== currentSlug && p.cluster === cluster)
    .slice(0, limit);
}
