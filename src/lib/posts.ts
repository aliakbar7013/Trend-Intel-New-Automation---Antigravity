import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { marked } from 'marked';

const postsDirectory = path.join(process.cwd(), 'content', 'posts');

export interface PostMeta {
  slug: string;
  title: string;
  description: string;
  date: string;
  category: string;
  tags: string[];
  keywords: string[];
}

export interface Post extends PostMeta {
  contentHtml: string;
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
      category: (data.category as string) || 'Personal Finance',
      tags: Array.isArray(data.tags) ? data.tags : [],
      keywords: Array.isArray(data.keywords) ? data.keywords : [],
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
      const contentHtml = marked.parse(content, { async: false }) as string;
      return {
        slug: postSlug,
        title: (data.title as string) || 'Untitled',
        description: (data.description as string) || '',
        date: (data.date as string) || '',
        category: (data.category as string) || 'Personal Finance',
        tags: Array.isArray(data.tags) ? data.tags : [],
        keywords: Array.isArray(data.keywords) ? data.keywords : [],
        contentHtml,
      };
    }
  }

  return null;
}
