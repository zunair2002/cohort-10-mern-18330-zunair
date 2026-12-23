const express = require('express');
const router = express.Router();
const pool = require('../config/db');
const AuthenticationMiddleware = require('../middleware/Authentication');
const GlobalError = require('../utils/GlobalError');

router.use(AuthenticationMiddleware);

function noteValues(body = {}) {
  const title = typeof body.title === 'string' ? body.title.trim() : '';
  const text = typeof body.text === 'string' ? body.text.trim() : '';
  if (!title || !text) throw new GlobalError('Title and text are required.', 400);
  if (title.length > 255 || text.length > 10000) throw new GlobalError('Title or note text is too long.', 400);
  return { title, text };
}

function noteId(value) {
  const id = Number(value);
  if (!Number.isInteger(id) || id < 1) throw new GlobalError('Invalid note id.', 400);
  return id;
}

const selectNotes = `SELECT id, title, content AS text,
  IF(is_completed, 'Ready', 'To do') AS status,
  is_favorite AS isFavorite,
  created_at AS createdAt, updated_at AS updatedAt FROM notes`;

router.get('/', async (req, res, next) => {
  try {
    const [notes] = await pool.execute(`${selectNotes} WHERE user_id = ? ORDER BY updated_at DESC`, [req.user.id]);
    res.json({ status: 'success', data: { notes } });
  } catch (error) { next(error); }
});

router.post('/', async (req, res, next) => {
  try {
    const { title, text } = noteValues(req.body);
    const [result] = await pool.execute('INSERT INTO notes (user_id, title, content, is_completed) VALUES (?, ?, ?, FALSE)', [req.user.id, title, text]);
    const [rows] = await pool.execute(`${selectNotes} WHERE id = ? AND user_id = ?`, [result.insertId, req.user.id]);
    res.status(201).json({ status: 'success', data: { note: rows[0] } });
  } catch (error) { next(error); }
});

router.patch('/:id/favorite', async (req, res, next) => {
  try {
    const id = noteId(req.params.id);
    const isFavorite = req.body?.isFavorite === true;
    const [result] = await pool.execute(
      'UPDATE notes SET is_favorite = ? WHERE id = ? AND user_id = ?',
      [isFavorite, id, req.user.id]
    );
    if (!result.affectedRows) return next(new GlobalError('Note not found.', 404));
    const [rows] = await pool.execute(`${selectNotes} WHERE id = ? AND user_id = ?`, [id, req.user.id]);
    res.json({ status: 'success', data: { note: rows[0] } });
  } catch (error) { next(error); }
});

router.patch('/:id', async (req, res, next) => {
  try {
    const { title, text } = noteValues(req.body);
    const completed = req.body.completing === true || req.body.status === 'Ready';
    const [result] = await pool.execute(
      'UPDATE notes SET title = ?, content = ?, is_completed = ? WHERE id = ? AND user_id = ?',
      [title, text, completed, noteId(req.params.id), req.user.id]
    );
    if (!result.affectedRows) return next(new GlobalError('Note not found.', 404));
    const [rows] = await pool.execute(`${selectNotes} WHERE id = ? AND user_id = ?`, [noteId(req.params.id), req.user.id]);
    res.json({ status: 'success', data: { note: rows[0] } });
  } catch (error) { next(error); }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const [result] = await pool.execute('DELETE FROM notes WHERE id = ? AND user_id = ?', [noteId(req.params.id), req.user.id]);
    if (!result.affectedRows) return next(new GlobalError('Note not found.', 404));
    res.status(204).send();
  } catch (error) { next(error); }
});

module.exports = router;
