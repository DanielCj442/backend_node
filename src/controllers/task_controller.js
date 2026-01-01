let tasks = [];

exports.getTasks = (req, res) => {
    const userId = req.user.id;
    const userTasks = tasks.filter(t => t.userId === userId);
    res.json(userTasks);
};

exports.createTask = (req, res) => {
    const { title } = req.body;

    const task = {
        id: Date.now().toString(),
        title,
        completed: false,
        userId: req.user.id,
    };

    tasks.push(task);
    res.status(201).json(task);
};

exports.toggleTask = (req, res) => {
    const { id } = req.params;

    const task = tasks.find(t => t.id === id && t.userId === req.user.id);
    if (!task) {
        return res.status(404).json({ message: 'Task not found' });
    }

    task.completed = !task.completed;
    res.json(task);
};
