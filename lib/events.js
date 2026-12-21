import { query } from './db';

const COLUMNS =
  'id, slug, title, description, category, venue, city, event_date, start_time, capacity, image_url, status, seo_title, seo_description';

export async function getUpcomingEvents({ category, limit } = {}) {
  try {
    const where = ["event_date >= CURDATE()", "status = 'published'"];
    const params = [];
    if (category) {
      where.push('category = ?');
      params.push(category);
    }
    let sql = `SELECT ${COLUMNS} FROM events WHERE ${where.join(' AND ')} ORDER BY event_date ASC, start_time ASC`;
    if (limit) {
      sql += ' LIMIT ?';
      params.push(Number(limit));
    }
    return await query(sql, params);
  } catch (err) {
    console.error('[db] getUpcomingEvents failed:', err.message);
    return [];
  }
}

export async function getPastEvents({ category, limit = 6 } = {}) {
  try {
    const where = ["event_date < CURDATE()", "status = 'published'"];
    const params = [];
    if (category) {
      where.push('category = ?');
      params.push(category);
    }
    params.push(Number(limit));
    return await query(
      `SELECT ${COLUMNS} FROM events WHERE ${where.join(' AND ')} ORDER BY event_date DESC LIMIT ?`,
      params
    );
  } catch (err) {
    console.error('[db] getPastEvents failed:', err.message);
    return [];
  }
}

export async function getEventBySlug(slug) {
  try {
    const rows = await query(`SELECT ${COLUMNS} FROM events WHERE slug = ? LIMIT 1`, [slug]);
    return rows[0] || null;
  } catch (err) {
    console.error('[db] getEventBySlug failed:', err.message);
    return null;
  }
}
