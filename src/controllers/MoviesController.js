const Genre = require("../models/Genre");
const Movie = require("../models/Movie");

class MoviesController {
    static async getAll(req, res) {
        try {
            const movies = await Movie.find().sort({ title: 1 });
            res.json({
                success: true,
                data: movies,
            });
        } catch (error) {
            console.error('Error in genreController.getAll:', error);
            throw new Error(error);
        }
    }

    static async getById(req, res) {
        try {
            const { id } = req.params;
            const movie = await req.data.populate('genre');
            res.json({
                success: true,
                data: movie,
            });
        } catch (error) {
            console.error('Error in genreController.getById:', error);
            throw new Error(error);
        }
    }

    static async create(req, res) {
        try {
            const { title, director, genre, releaseYear, rating, duration, description, price, inStock} = req.body;
            if (!title || !director || !genre || !price ) {
                res.json({ success: false, message: 'Invalid data inputs' });
            }
            const genryObject = await Genre.findById(genre);
            if(!genryObject){
                throw new Error("invalid genry");
            }
            const movie = await Movie.create({ title, director, genre, releaseYear, rating, duration, description, price, inStock});

            res.status(201).json({ success :true, data:movie});
        } catch (error) {
            console.error('Error in genreController.create:', error);
            throw new Error(error);
        }
    }

    static async update(req, res) {
        try {
            const { id } = req.params;
            const { title, director, genre, releaseYear, rating, duration, description, price, inStock} = req.body;
            if (!title || !director || !genre || !price ) {
                res.json({ success: false, message: 'Invalid data inputs' });
            }
            const genryObject = await Genre.findById(genre);
            if(!genryObject){
                throw new Error("invalid genry");
            }
            const movie = await Movie.findByIdAndUpdate(
                { _id: id },
                { title, director, genre, releaseYear, rating, duration, description, price, inStock},
                { new: true }
            );
            res.json({
                success: true,
                data: movie,
            });
        } catch (error) {
            console.error('Error in genreController.update:', error);
            throw new Error(error);
        }
    }

    static async remove(req, res) {
        try {
            const { id } = req.params;
            const deleted = await Movie.findByIdAndDelete(id, { new: true });
            res.json({
                success: true,
                message: 'Deleted successfully'
            });
        }catch (error) {
            console.error('Error in genreController.update:', error);
            throw new Error(error);
        }
    }

    static async getByGenre(req, res, next) {
        try {
        const { genreId } = req.params;
        const genreExists = await Genre.findById(genreId);
        if (!genreExists) return res.status(404).json({success: false, message: 'Genre not found' });

        const movies = await Movie.find({ genre: genreId }).populate('genre');
        res.status(200).json({ 
            success: true, 
            data: movies 
        });
        } catch (error) {
            console.error('Error in genreController.update:', error);
            throw new Error(error);
        }
  }
}

module.exports = MoviesController;
