import express from 'express';
import { body, validationResult } from 'express-validator';
import { todoStorage } from '../utils/storage.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// Apply authentication middleware to all routes
router.use(protect);

// Validation middleware
const validateTodo = [
  body('text')
    .trim()
    .isLength({ min: 1, max: 500 })
    .withMessage('Todo text must be between 1 and 500 characters'),
  body('priority')
    .optional()
    .isIn(['low', 'medium', 'high'])
    .withMessage('Priority must be low, medium, or high'),
  body('dueDate')
    .optional()
    .isISO8601()
    .withMessage('Due date must be a valid date')
];

// @route   GET /api/todos
// @desc    Get all todos for the authenticated user
// @access  Private
router.get('/', async (req, res) => {
  try {
    const todos = await todoStorage.findByUser(req.user.id);
    
    // Sort by creation date (newest first)
    todos.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    res.json({
      success: true,
      data: todos
    });
  } catch (error) {
    console.error('Get todos error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching todos'
    });
  }
});

// @route   POST /api/todos
// @desc    Create a new todo
// @access  Private
router.post('/', validateTodo, async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors: errors.array()
      });
    }

    const { text, priority, dueDate } = req.body;

    const todo = await todoStorage.create({
      text,
      priority: priority || 'medium',
      dueDate: dueDate || null,
      userId: req.user.id
    });

    res.status(201).json({
      success: true,
      message: 'Todo created successfully',
      data: todo
    });
  } catch (error) {
    console.error('Create todo error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while creating todo'
    });
  }
});

// @route   GET /api/todos/:id
// @desc    Get a specific todo
// @access  Private
router.get('/:id', async (req, res) => {
  try {
    const todo = await todoStorage.findById(req.params.id);

    if (!todo || todo.userId !== req.user.id) {
      return res.status(404).json({
        success: false,
        message: 'Todo not found'
      });
    }

    res.json({
      success: true,
      data: todo
    });
  } catch (error) {
    console.error('Get todo error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching todo'
    });
  }
});

// @route   PUT /api/todos/:id
// @desc    Update a todo
// @access  Private
router.put('/:id', validateTodo, async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors: errors.array()
      });
    }

    const { text, completed, priority, dueDate } = req.body;

    // Check if todo exists and belongs to user
    const existingTodo = await todoStorage.findById(req.params.id);
    if (!existingTodo || existingTodo.userId !== req.user.id) {
      return res.status(404).json({
        success: false,
        message: 'Todo not found'
      });
    }

    const todo = await todoStorage.update(req.params.id, {
      text,
      completed,
      priority,
      dueDate
    });

    res.json({
      success: true,
      message: 'Todo updated successfully',
      data: todo
    });
  } catch (error) {
    console.error('Update todo error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while updating todo'
    });
  }
});

// @route   PATCH /api/todos/:id/toggle
// @desc    Toggle todo completion status
// @access  Private
router.patch('/:id/toggle', async (req, res) => {
  try {
    const todo = await todoStorage.findById(req.params.id);

    if (!todo || todo.userId !== req.user.id) {
      return res.status(404).json({
        success: false,
        message: 'Todo not found'
      });
    }

    const updatedTodo = await todoStorage.update(req.params.id, {
      completed: !todo.completed
    });

    res.json({
      success: true,
      message: 'Todo status updated successfully',
      data: updatedTodo
    });
  } catch (error) {
    console.error('Toggle todo error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while toggling todo'
    });
  }
});

// @route   DELETE /api/todos/:id
// @desc    Delete a todo
// @access  Private
router.delete('/:id', async (req, res) => {
  try {
    const todo = await todoStorage.findById(req.params.id);

    if (!todo || todo.userId !== req.user.id) {
      return res.status(404).json({
        success: false,
        message: 'Todo not found'
      });
    }

    await todoStorage.delete(req.params.id);

    res.json({
      success: true,
      message: 'Todo deleted successfully'
    });
  } catch (error) {
    console.error('Delete todo error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while deleting todo'
    });
  }
});

// @route   DELETE /api/todos
// @desc    Delete all completed todos for the user
// @access  Private
router.delete('/', async (req, res) => {
  try {
    await todoStorage.deleteCompletedByUser(req.user.id);

    res.json({
      success: true,
      message: 'Completed todos deleted successfully'
    });
  } catch (error) {
    console.error('Delete completed todos error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while deleting completed todos'
    });
  }
});

export default router; 