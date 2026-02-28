
import { db } from '../../db.js';
import { notes } from '../../schema.js';
import { eq } from 'drizzle-orm';

export async function createNote(title, content) {
  await db.insert(notes).values({
    title,
    content,
  });
}

export async function getAllNotes() {
  const data = await db.select().from(notes);
  return data;
}


export async function deleteNote(id) {
  return await db
    .delete(notes)
    .where(eq(notes.id, id));
}

export async function updateNote(id, title, content) {
  return await db
    .update(notes)
    .set({
      title,
      content,
    })
    .where(eq(notes.id, id));
}