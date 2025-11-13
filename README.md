# Movie Store API

Express.js API with MongoDB (Mongoose), clean architecture, custom middlewares, full CRUD for Movies and Genres, and robust error handling.

## Features

- Two related models: Movie ↔ Genre (ObjectId ref)
- Full CRUD endpoints with populate for genre data
- Request logging, validation middlewares, centralized error handling
- 404 handler and CastError/duplicate/validation guards
- Postman collection ready for testing

## Tech

- Express, Mongoose, Morgan, Dotenv, Nodemon
- ES Modules, clean folder structure

## Setup

1. Clone the repo:
2. Install dependencies:
3. Create `.env`:
4. Run:

## Endpoints

- Genres
- GET `/api/genres`
- GET `/api/genres/:id`
- POST `/api/genres`
- PUT `/api/genres/:id`
- DELETE `/api/genres/:id`
- Movies
- GET `/api/movies`
- GET `/api/movies/:id`
- POST `/api/movies`
- PUT `/api/movies/:id`
- DELETE `/api/movies/:id`
- GET `/api/movies/genre/:genreId`

## Postman

- Import the collection from `https://documenter.getpostman.com/view/19544802/2sB3WvMdTo`
- Environment variables:
- `baseUrl` = `http://localhost:5000`
- `genreId`, `movieId` are set dynamically from tests

## Notes

- The Movie create/update ensures the provided `genre` exists.
- All controllers use try/catch and bubble errors to the global handler.
- Validation includes reasonable year, rating bounds, and ID format checks.
