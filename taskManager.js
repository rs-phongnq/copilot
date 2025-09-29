class Task {
    constructor(description) {
        this.description = description;
        this.done = false;
    }
}

class TaskManager {
    constructor() {
        this.tasks = [];
    }

    addTask(description) {
        const task = new Task(description);
        this.tasks.push(task);
    }

    listTasks() {
        return this.tasks;
    }

    markTaskAsDone(index) {
        if (this.tasks[index]) {
            this.tasks[index].done = true;
        }
    }

    deleteTask(index) {
        if (this.tasks[index]) {
            this.tasks.splice(index, 1);
        }
    }  
}

module.exports = TaskManager;

// Example usage:
// const manager = new TaskManager();
// manager.addTask('Write code');
// manager.markTaskAsDone(0);
// console.log(manager.listTasks());