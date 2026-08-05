const express = require('express');
const router = express.Router();
const controller = require('../controllers/expenseController');

router.get('/', controller.home);
router.get('/add', controller.addPage);
router.post('/add', controller.addExpense);
router.get('/delete/:id', controller.deleteExpense);
router.get('/edit/:id', controller.editPage);
router.post('/edit/:id', controller.updateExpense);

module.exports = router;

