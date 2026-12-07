// Blog posts carried over from the current BayRidge site (bayridgedentalcare.com), captured 2026-12-07.
// posts.json holds cleaned post HTML; addresses match the current site.
import data from './posts.json';
export interface Post { slug: string; title: string; date: string; excerpt: string; body: string; image: { src: string; width: number; height: number; alt?: string } | null; }
export const posts = data as Post[];
export function formatDate(date: string) {
  return new Date(`${date}T12:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
}
