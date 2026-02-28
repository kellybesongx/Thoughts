import express from 'express';
import { createNoteHandler, deleteNoteHandler, getNotesHandler, updateNoteHandler } from '../controllers/note.controller.js';
// import { getAllNotes } from '../services/note.service.js';
// import {createNote} from '../services/note.service.js'
// import {db} from '../../db.js'

const router = express.Router();


router.post('/', (req, res) => {
   const start = Date.now();

   createNoteHandler(req, res);

  const latency = Date.now() - start;
  console.log('WRITE latency:', latency, 'ms');
});

// router.get('/', async (req, res) => {
//   const start = Date.now();
//   const data = await getNotesHandler(req, res);
//   const latency = Date.now() - start;

//   console.log('READ latency:', latency, 'ms');
//   console.log(data)

//   res.json(data);
// } )

router.get('/', getNotesHandler)

router.delete('/:id', deleteNoteHandler)

router.put("/:id", updateNoteHandler);

export default router;