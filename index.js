const express = require('express');
const app = express();

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));

// Data Storage (Module 3/6 Concept)
let tasks = [
    { id: 1, text: "Complete Node.js Lab Exercise", completed: false, important: true },
    { id: 2, text: "Review ES6 Arrow Functions", completed: true, important: false }
];

// Helper function to get summary data
function getSummary() {
    return {
        total: tasks.length,
        completedCount: tasks.filter(t => t.completed).length
    };
}

// Routes
app.get('/', (req, res) => {
    res.render('todo', { 
        tasks: tasks, 
        ...getSummary() 
    });
});

app.post('/add', (req, res) => {
    const text = req.body.taskText.trim();
    if (text) {
        tasks.push({ id: Date.now(), text: text, completed: false, important: false });
    }
    res.redirect('/');
});

app.post('/important/:id', (req, res) => {
    const task = tasks.find(t => t.id == req.params.id);
    if (task) task.important = !task.important;
    res.redirect('/');
});

app.post('/toggle/:id', (req, res) => {
    const task = tasks.find(t => t.id == req.params.id);
    if (task) task.completed = !task.completed;
    res.redirect('/');
});

app.post('/delete/:id', (req, res) => {
    tasks = tasks.filter(t => t.id != req.params.id);
    res.redirect('/');
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));