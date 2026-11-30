// models/assignment.js - Mongoose schema for one assignment record (pattern from CRUD Part-1 models/book.js)
const mongoose = require('mongoose');

let assignmentModel = mongoose.Schema({
    course: String,
    title: String,
    dueDate: Date,
    status: String,
    priority: String
},
{
    collection: "assignments"
});
module.exports = mongoose.model('Assignment', assignmentModel);