// routes/assignment.js - all CRUD routes for assignments
let express = require('express');
let router = express.Router();
let Assignment = require('../models/assignment'); // connect the router with the model

/* READ: show every assignment (lecture pattern, CRUD Part-1) */
router.get('/', async (req, res, next) => {
    try {
        const list = await Assignment.find().sort({ dueDate: 1 });
        res.render('assignments/list', { title: 'Assignments', list: list, error: '' });
    } catch (err) {
        console.log(err);
        res.render('assignments/list', { title: 'Assignments', list: [], error: 'Error on Server' });
    }
});

/* CREATE: show the empty form */
router.get('/add', (req, res, next) => {
    res.render('assignments/add', { title: 'Add Assignment' });
});

/* CREATE: save the new record (new Model(...).save() from the Mongoose slides) */
router.post('/add', async (req, res, next) => {
    try {
        let newAssignment = new Assignment({
            course: req.body.course,
            title: req.body.title,
            dueDate: req.body.dueDate,
            status: req.body.status,
            priority: req.body.priority
        });
        await newAssignment.save();
        res.redirect('/assignments');
    } catch (err) {
        next(err);
    }
});

/* UPDATE: show the form filled with the current record (Model.findById, Mongoose docs) */
router.get('/edit/:id', async (req, res, next) => {
    try {
        const assignment = await Assignment.findById(req.params.id);
        res.render('assignments/edit', { title: 'Edit Assignment', assignment: assignment });
    } catch (err) {
        next(err);
    }
});

/* UPDATE: save the changes (Model.findByIdAndUpdate, Mongoose docs) */
router.post('/edit/:id', async (req, res, next) => {
    try {
        await Assignment.findByIdAndUpdate(req.params.id, {
            course: req.body.course,
            title: req.body.title,
            dueDate: req.body.dueDate,
            status: req.body.status,
            priority: req.body.priority
        });
        res.redirect('/assignments');
    } catch (err) {
        next(err);
    }
});

/* DELETE: remove the record (Model.findByIdAndDelete, Mongoose docs). The confirmation message is shown in the view */
router.post('/delete/:id', async (req, res, next) => {
    try {
        await Assignment.findByIdAndDelete(req.params.id);
        res.redirect('/assignments');
    } catch (err) {
        next(err);
    }
});

module.exports = router;