import moviesRouter from './movies.route.js';
import { Router } from 'express';

const router = Router();

router
    .use('/movies', moviesRouter)

export default router;