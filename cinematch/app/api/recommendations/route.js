import pool from '@/lib/db';

export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const movieIds = searchParams.get('movieIds'); // e.g. "27205,155,550"

    if (!movieIds) {
      return Response.json({ error: 'movieIds required' }, { status: 400 });
    }

    const ids = movieIds.split(',').map(Number).filter(Boolean);

    const [rows] = await pool.query(
      `SELECT tmdb_id AS id, title, poster_path AS poster, year AS date
       FROM movies
       WHERE tmdb_id IN (?)`,
      [ids]
    );

    return Response.json(rows);
  } catch (err) {
    console.error(err);
    return Response.json({ error: 'Database error' }, { status: 500 });
  }
}