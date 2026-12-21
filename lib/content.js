import { query } from './db';

export async function getPublishedBlogs(limit) {
  try {
    let sql = `SELECT id, slug, title, excerpt, cover_image, published_at FROM blogs
      WHERE status = 'published' AND (published_at IS NULL OR published_at <= NOW())
      ORDER BY COALESCE(published_at, created_at) DESC`;
    const params = [];
    if (limit) { sql += ' LIMIT ?'; params.push(Number(limit)); }
    return await query(sql, params);
  } catch (err) {
    console.error('[db] getPublishedBlogs failed:', err.message);
    return [];
  }
}

export async function getBlogBySlug(slug) {
  try {
    const rows = await query(`SELECT * FROM blogs WHERE slug = ? AND status = 'published' LIMIT 1`, [slug]);
    return rows[0] || null;
  } catch (err) {
    console.error('[db] getBlogBySlug failed:', err.message);
    return null;
  }
}

export async function getGallery(limit = 12) {
  try { return await query('SELECT * FROM gallery ORDER BY sort_order ASC, id DESC LIMIT ?', [Number(limit)]); }
  catch (err) { console.error('[db] getGallery failed:', err.message); return []; }
}

export async function getTestimonials(limit = 6) {
  try { return await query('SELECT * FROM testimonials WHERE is_featured = 1 ORDER BY id DESC LIMIT ?', [Number(limit)]); }
  catch (err) { console.error('[db] getTestimonials failed:', err.message); return []; }
}

export async function getClients(limit = 12) {
  try { return await query('SELECT * FROM clients ORDER BY sort_order ASC, id ASC LIMIT ?', [Number(limit)]); }
  catch (err) { console.error('[db] getClients failed:', err.message); return []; }
}
