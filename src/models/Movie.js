const mongoose = require("mongoose");

const Movie = mongoose.model("Movie", new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, 'Movie title is required'],
            trim: true,
            minlength: [1, 'Title must be at least 1 character']
        },
        director: {
            type: String,
            required: [true, 'Director is required'],
            trim: true
        },
        genre: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Genre',
            required: [true, 'Genre is required']
        },
        releaseYear: {
            type: Number,
            validate: {
                validator: (year) => year >= 1888 && year <= new Date().getFullYear() + 1,
                message: 'Release year must be between 1888 and next year'
            }
        },
        rating: {
            type: Number,
            min: [0, 'Rating cannot be less than 0'],
            max: [10, 'Rating cannot be more than 10']
        },
        duration: {
            type: Number,
            min: [1, 'Duration must be at least 1 minute']
        },
        description: {
            type: String,
            trim: true,
            maxlength: [500, 'Description must be less than 500 characters'],
        },
        price: {
            type: Number,
            required: [true, 'Price is required'],
            min: [0, 'Price cannot be negative']
        },
        inStock: {
            type: Boolean,
            default: true
        }
    },
    { timestamps: true }
));


module.exports = Movie;