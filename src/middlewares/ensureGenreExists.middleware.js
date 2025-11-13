const Genre = require('../models/Genre.js');

// Route-level middleware: ensure genre exists before update/delete/get by Id
const ensureGenreExists = async (req, res, next) => {
    try {
        const { id } = req.params;
        const genre = await Genre.findById(id);
        if (!genre) return res.status(404).json({suucess : false , message: 'Genre not found' });
        req.data = genre;
        next();
    } catch (error) {
        next(new Error(`Failed genre existence check: ${error.message}`));
    }
};

module.exports = ensureGenreExists;