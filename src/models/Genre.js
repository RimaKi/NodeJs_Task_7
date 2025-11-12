const mongoose = require("mongoose");
const { Schema } = mongoose;

const Genre = mongoose.model("Genre", new mongoose.Schema({
    
},{
    timestamps: true, 
}));


module.exports = Genre;