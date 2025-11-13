const Movie = require('../models/Movie.js');

// Route-level middleware: ensure movie exists before update/delete/get by Id
const ensureMovieExists = async (req, res, next) => {
    try {
        
        const { id } = req.params;
        const movie = await Movie.findById(id);
        if (!movie) return res.status(404).json({success:false, message: 'Movie not found' });
        req.data = movie;
        next();
    } catch (error) {
        next(new Error(`Failed movie existence check: ${error.message}`));
    }
};


module.exports = ensureMovieExists;