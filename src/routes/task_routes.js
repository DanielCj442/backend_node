const express = require('express');
const router = express.Router();

const {
  getTasks,
  createTask,
  toggleTask,
} = require('../controllers/task_controller');

const { authenticate } = require('../middleware/auth_middleware');

router.use(authenticate);

router.get('/', getTasks);
router.post('/', createTask);
router.patch('/:id/toggle', toggleTask);

module.exports = router;
