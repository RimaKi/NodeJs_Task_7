const express = require("express");
const router = express.Router();
const GenreController = require("../controllers/GenreController");
const ensureGenreExists = require("../middlewares/ensureGenreExists.middleware");



router.get('/', GenreController.getAll);

router.get('/:id',ensureGenreExists, GenreController.getById);

router.post('/', GenreController.create);

router.put('/:id',ensureGenreExists, GenreController.update);

router.delete('/:id',ensureGenreExists, GenreController.remove);

module.exports = router;