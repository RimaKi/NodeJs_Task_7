const mongoose = require('mongoose');
const { Schema } = mongoose;

const Genre = mongoose.model(
    'Genre',
    new mongoose.Schema(
        {
            name: {
                type: String,
                required: [true, 'Genre name is required'],
                unique: true,
                trim: true,
                minlength: [2, 'Genre name must be at least 2 characters'],
            },
            description: {
                type: String,
                trim: true,
                maxlength: [500, 'Description must be less than 500 characters'],
            },
        },
        { timestamps: true }
    )
);

module.exports = Genre;
