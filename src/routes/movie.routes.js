const express = require('express');
const router = express.Router();
const MoviesController = require('../controllers/MoviesController.js');
const ensureMovieExists = require('../middlewares/ensureMovieExists.middleware.js');

router.get('/', MoviesController.getAll);

router.get('/:id', ensureMovieExists, MoviesController.getById);

router.post('/', MoviesController.create);

router.put('/:id', ensureMovieExists, MoviesController.update);

router.delete('/:id', ensureMovieExists, MoviesController.remove);

router.get('/genre/:genreId', MoviesController.getByGenre);

module.exports = router;
