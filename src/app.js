require("dotenv").config();

const express = require("express");
const app = express();

const mongoose = require("mongoose");

const morgan = require("morgan");
app.use(morgan('dev'));

const logMiddleware = require("./middlewares/log.middleware.js")
app.use(logMiddleware);

app.use("api/genres",require("./routes/genre.routes.js"));
app.use("api/movies",require("./routes/movie.routes.js"));


const PORT = process.env.PORT;
const MONGO_URL = process.env.MONGODB_URI;

mongoose.connect(MONGO_URL)
.then((result) => {
    console.log("Connected to database done");
    app.listen(PORT , ()=>{
    console.log(`The server was running on port ${PORT}`);
});
}).catch((err) => {
    console.log("Error:",err.message);
});


