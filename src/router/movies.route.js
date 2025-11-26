import controller from '../controller/movies.controller.js';
import { Router } from 'express';

const router = Router();

router
    .post('/', controller.create)
    .get('/', controller.findAll)
    .get('/:id', controller.findOne)
    .patch('/:id', controller.update)
    .delete('/:id', controller.remove)

export default router;