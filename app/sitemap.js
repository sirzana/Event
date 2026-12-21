import { query } from '@/lib/db';

export const revalidate = 3600;

export default async function sitemap() {
  const base = process.env.SITE_URL || 'http://localhost:3000';
  const staticPages = ['', '/about', '/services', '/events', '/blog', '/contact', '/privacy', '/terms'];
  const entries = staticPages.map((path) => ({
    url: `${base}${path}`,
    changeFrequency: path === '' ? 'weekly' : 'monthly',
    priority: path === '' ? 1 : 0.7,
  }));
  try {
    const [events, blogs] = await Promise.all([
      query("SELECT slug, updated_at FROM events WHERE status = 'published'"),
      query("SELECT slug, updated_at FROM blogs WHERE status = 'published'"),
    ]);
    for (const event of events) entries.push({ url: `${base}/events/${event.slug}`, lastModified: event.updated_at, changeFrequency: 'weekly', priority: 0.8 });
    for (const blog of blogs) entries.push({ url: `${base}/blog/${blog.slug}`, lastModified: blog.updated_at, changeFrequency: 'weekly', priority: 0.8 });
  } catch (err) {
    console.error('[sitemap] database unavailable:', err.message);
  }
  return entries;
}
