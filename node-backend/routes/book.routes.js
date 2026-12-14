const express = require('express');
const router = express.Router();
const Book = require('../model/Book');

// Create a book
router.post('/add-book', async (req, res, next) => {
  try {
    const data = await Book.create(req.body);
    res.status(201).json(data);
  } catch (error) {
    next(error);
  }
});

// Read all books
router.get('/', async (req, res, next) => {
  try {
    const data = await Book.find();
    res.json(data);
  } catch (error) {
    next(error);
  }
});

// Read a single book
router.get('/read-book/:id', async (req, res, next) => {
  try {
    const data = await Book.findById(req.params.id);
    res.json(data);
  } catch (error) {
    next(error);
  }
});

// Update a book
router.put('/update-book/:id', async (req, res, next) => {
  try {
    const data = await Book.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true }
    );

    if (!data) {
      return res.status(404).json({
        message: 'Book not found'
      });
    }

    res.status(200).json(data);
  } catch (error) {
    next(error);
  }
});

// Delete a book
router.delete('/delete-book/:id', async (req, res, next) => {
  try {
    const data = await Book.findByIdAndDelete(req.params.id);

    if (!data) {
      return res.status(404).json({
        message: 'Book not found'
      });
    }

    res.status(200).json({
      message: 'Book deleted successfully'
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;