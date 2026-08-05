const expenses = require('../models/expenseModel');

exports.home = (req, res) => {
	let income = 0;
	let expense = 0;

	expenses.forEach(item => {
		if (item.type === 'Income') income += Number(item.amount);
		else expense += Number(item.amount);
	});

	res.render('index', {
		expenses,
		income,
		expense,
		balance: income - expense
	});
};

exports.addPage = (req, res) => { res.render('addExpense'); };

exports.addExpense = (req, res) => {
	const { title, amount, type, date } = req.body;
	expenses.push({ id: Date.now(), title, amount, type, date });
	res.redirect('/');
};

exports.deleteExpense = (req, res) => {
	const id = Number(req.params.id);
	const index = expenses.findIndex(e => e.id === id);
	if (index !== -1) expenses.splice(index, 1);
	res.redirect('/');
};

exports.editPage = (req, res) => {
	const id = Number(req.params.id);
	const expense = expenses.find(e => e.id === id);
	if (!expense) return res.redirect('/');
	res.render('editExpense', { expense });
};

exports.updateExpense = (req, res) => {
	const id = Number(req.params.id);
	const expense = expenses.find(e => e.id === id);
	if (expense) {
		expense.title = req.body.title;
		expense.amount = req.body.amount;
		expense.type = req.body.type;
		expense.date = req.body.date;
	}
	res.redirect('/');
};

