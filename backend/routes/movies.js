const express = require('express');
const router = express.Router();
const { getMovies, getMovieById, addMovie, updateMovie, deleteMovie } = require('../controllers/movieController');
const { authenticate } = require('../middleware/auth');

// Public routes
router.get('/', getMovies);
router.get('/:id', getMovieById);

// Protected routes (require login)
router.post('/', authenticate, addMovie);
router.put('/:id', authenticate, updateMovie);
router.delete('/:id', authenticate, deleteMovie);

module.exports = router;