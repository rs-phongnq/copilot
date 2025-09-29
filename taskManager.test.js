const TaskManager = require('./taskManager');

describe('TaskManager', () => {
    let manager;

    beforeEach(() => {
        manager = new TaskManager();
    });

    test('should initialize with empty tasks array', () => {
        expect(manager.tasks).toEqual([]);
        expect(manager.listTasks()).toEqual([]);
    });

    test('should add a task with correct properties', () => {
        manager.addTask('Write tests');
        
        expect(manager.tasks).toHaveLength(1);
        expect(manager.tasks[0].description).toBe('Write tests');
        expect(manager.tasks[0].done).toBe(false);
    });

    test('should add multiple tasks', () => {
        manager.addTask('Task 1');
        manager.addTask('Task 2');
        manager.addTask('Task 3');
        
        expect(manager.tasks).toHaveLength(3);
        expect(manager.tasks[0].description).toBe('Task 1');
        expect(manager.tasks[1].description).toBe('Task 2');
        expect(manager.tasks[2].description).toBe('Task 3');
    });

    test('should list all tasks', () => {
        manager.addTask('Task 1');
        manager.addTask('Task 2');
        
        const tasks = manager.listTasks();
        expect(tasks).toHaveLength(2);
        expect(tasks[0].description).toBe('Task 1');
        expect(tasks[1].description).toBe('Task 2');
    });

    test('should mark task as done by index', () => {
        manager.addTask('Complete project');
        manager.markTaskAsDone(0);
        
        expect(manager.tasks[0].done).toBe(true);
    });

    test('should not crash when marking non-existent task as done', () => {
        manager.addTask('Task 1');
        
        expect(() => manager.markTaskAsDone(5)).not.toThrow();
        expect(() => manager.markTaskAsDone(-1)).not.toThrow();
    });

    test('should delete task by index', () => {
        manager.addTask('Task 1');
        manager.addTask('Task 2');
        manager.addTask('Task 3');
        
        manager.deleteTask(1);
        
        expect(manager.tasks).toHaveLength(2);
        expect(manager.tasks[0].description).toBe('Task 1');
        expect(manager.tasks[1].description).toBe('Task 3');
    });

    test('should not crash when deleting non-existent task', () => {
        manager.addTask('Task 1');
        
        expect(() => manager.deleteTask(5)).not.toThrow();
        expect(() => manager.deleteTask(-1)).not.toThrow();
        expect(manager.tasks).toHaveLength(1);
    });

    test('should handle complete workflow', () => {
        // Add tasks
        manager.addTask('Buy groceries');
        manager.addTask('Walk the dog');
        manager.addTask('Write code');
        
        // Mark one as done
        manager.markTaskAsDone(1);
        
        // Delete one task
        manager.deleteTask(0);
        
        expect(manager.tasks).toHaveLength(2);
        expect(manager.tasks[0].description).toBe('Walk the dog');
        expect(manager.tasks[0].done).toBe(true);
        expect(manager.tasks[1].description).toBe('Write code');
        expect(manager.tasks[1].done).toBe(false);
    });

    test('should handle empty string task description', () => {
        manager.addTask('');
        
        expect(manager.tasks).toHaveLength(1);
        expect(manager.tasks[0].description).toBe('');
        expect(manager.tasks[0].done).toBe(false);
    });
});