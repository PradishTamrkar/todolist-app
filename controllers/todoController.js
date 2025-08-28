var bodyParser = require('body-parser')
var mongoose = require('mongoose')

// connecting to database
mongoose.connect('mongodb://localhost:27017/todo')

// creating schema
var todoSchema = new mongoose.Schema({
    item: String
})

// creating a model (collection = "todo")
var Todo = mongoose.model('ToDo', todoSchema, 'todo')

var urlencodedParser = bodyParser.urlencoded({ extended: false })

module.exports = function (app) {

    // GET all todos
    app.get('/todo', async function(req, res) {
    try {
        const data = await Todo.find({});
        res.render('todo', { todo: data });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

    // POST a new todo
    app.post('/todo', urlencodedParser, async function(req, res) {
    try {
        const newTodo = new Todo(req.body);
        const data = await newTodo.save();
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


    app.delete('/todo/:item', async function(req, res) {
    try {
        const data = await Todo.deleteOne({ item: req.params.item.replace(/\-/g, " ") });
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

}
