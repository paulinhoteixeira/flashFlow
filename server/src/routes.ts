import { Router } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { openDb } from './database';

const routes = Router();


const VALID_CATEGORIES = ['JavaScript', 'React', 'Tailwind CSS', 'NodeJS'];

routes.get('/flashcards', async (req, res) => {
  const db = await openDb();
  const flashcards = await db.all('SELECT * FROM flashcards ORDER BY created_at DESC');
  
  return res.json(flashcards);
});


routes.post('/flashcards', async (req, res) => {
  const { question, answer, category } = req.body;


  if (!question || !answer) {
    return res.status(400).json({ error: 'Pergunta e resposta são obrigatórias.' });
  }


  if (!category) {
    return res.status(400).json({ error: 'A categoria é obrigatória.' });
  }

  if (!VALID_CATEGORIES.includes(category)) {
    return res.status(400).json({ 
      error: 'Categoria inválida. Escolha entre: JavaScript, React, Tailwind CSS.' 
    });
  }


  const id = uuidv4();
  const db = await openDb();

  await db.run(
    'INSERT INTO flashcards (id, question, answer, category) VALUES (?, ?, ?, ?)',
    [id, question, answer, category]
  );

  return res.status(201).json({ id, question, answer, category });
});


routes.put('/flashcards/:id', async (req, res) => {
  const { id } = req.params;
  const { question, answer, category } = req.body;

  if (!question || !answer) {
    return res.status(400).json({ error: 'Pergunta e resposta são obrigatórias.' });
  }

  if (!category || !VALID_CATEGORIES.includes(category)) {
    return res.status(400).json({ error: 'Categoria inválida ou ausente.' });
  }

  const db = await openDb();
  
  // Verifica se o flashcard existe antes de editar
  const flashcard = await db.get('SELECT * FROM flashcards WHERE id = ?', [id]);
  
  if (!flashcard) {
    return res.status(404).json({ error: 'Flashcard não encontrado.' });
  }

  await db.run(
    'UPDATE flashcards SET question = ?, answer = ?, category = ? WHERE id = ?',
    [question, answer, category, id]
  );

  return res.json({ id, question, answer, category });
});

// Deletar um flashcard
routes.delete('/flashcards/:id', async (req, res) => {
  const { id } = req.params;
  const db = await openDb();

  const flashcard = await db.get('SELECT * FROM flashcards WHERE id = ?', [id]);
  
  if (!flashcard) {
    return res.status(404).json({ error: 'Flashcard não encontrado.' });
  }

  await db.run('DELETE FROM flashcards WHERE id = ?', [id]);

  return res.status(204).send(); // 204 significa "No Content" (sucesso sem corpo na resposta)
});

// Exporta as rotas para serem usadas no server.ts
export { routes };