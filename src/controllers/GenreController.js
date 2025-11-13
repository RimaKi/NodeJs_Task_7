const Genre = require('../models/Genre');

class GenreController {
  static async getAll(req, res) {
    try {
      const genres = await Genre.find().sort({ name: 1 });
      res.json({
        success: true,
        data: genres,
      });
    } catch (error) {
      console.error('Error in genreController.getAll:', error);
      throw new Error(error);
    }
  }

  static async getById(req, res) {
    try {
      const genre = req.data;
      res.json({
        success: true,
        data: genre,
      });
    } catch (error) {
      console.error('Error in genreController.getById:', error);
      throw new Error(error);
    }
  }

  static async create(req, res) {
    try {
      const { name, description } = req.body;
      if (!name || typeof name != 'string') {
        res.json({ success: false, message: 'Invalid name' });
      }
      if (!description || typeof description != 'string') {
        res.json({ success: false, message: 'Invalid description' });
      }
      const genre = await Genre.create({ name, description });

      res.status(201).json({ success: true, data: genre });
    } catch (error) {
      console.error('Error in genreController.create:', error);
      throw new Error(error);
    }
  }

  static async update(req, res) {
    try {
      const { name, description } = req.body;
      const { id } = req.params;

      if (!name || typeof name != 'string') {
        res.json({ success: false, message: 'Invalid name' });
      }
      if (!description || typeof description != 'string') {
        res.json({ success: false, message: 'Invalid description' });
      }
      const genre = await Genre.findByIdAndUpdate(
        { _id: id },
        { name, description },
        { new: true }
      );
      res.json({
        success: true,
        data: genre,
      });
    } catch (error) {
      console.error('Error in genreController.update:', error);
      throw new Error(error);
    }
  }

  static async remove(req, res) {
    try {
      const { id } = req.params;
      await Genre.findByIdAndDelete(id, { new: true });
      res.json({
        success: true,
        message: 'Deleted successfully'
      });
    } catch (error) {
      console.error('Error in genreController.delete:', error);
      throw new Error(error);
    }
  }
}

module.exports = GenreController;
