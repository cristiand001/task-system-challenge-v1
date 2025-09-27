import { TaskService } from '../services/task.service';
import { TaskStatus, TaskPriority } from '../types/task.types';

describe('TaskService', () => {
  let service: TaskService;

  beforeEach(() => {
    service = new TaskService();
  });

  describe('createTask', () => {
    it('should create a task with default status', () => {
      const task = service.createTask({
        title: 'Test Task'
      });

      expect(task.id).toBeDefined();
      expect(task.title).toBe('Test Task');
      expect(task.status).toBe(TaskStatus.BACKLOG);
      expect(task.subtasks).toEqual([]);
    });

    it('should create a task with all fields', () => {
      const task = service.createTask({
        title: 'Complete Task',
        description: 'Description',
        priority: TaskPriority.HIGH,
        status: TaskStatus.STARTED,
        estimate: 5
      });

      expect(task.priority).toBe(TaskPriority.HIGH);
      expect(task.status).toBe(TaskStatus.STARTED);
      expect(task.estimate).toBe(5);
    });

    it('should create a subtask', () => {
      const parent = service.createTask({ title: 'Parent' });
      const subtask = service.createTask({
        title: 'Subtask',
        parentId: parent.id
      });

      const retrieved = service.getTaskById(parent.id);
      expect(retrieved.subtasks).toHaveLength(1);
      expect(retrieved.subtasks[0].id).toBe(subtask.id);
    });

    it('should throw error for invalid parent', () => {
      expect(() => {
        service.createTask({
          title: 'Task',
          parentId: 'invalid-id'
        });
      }).toThrow();
    });
  });

  describe('getAllTasks', () => {
    it('should return paginated tasks', () => {
      service.createTask({ title: 'Task 1' });
      service.createTask({ title: 'Task 2' });
      service.createTask({ title: 'Task 3' });

      const result = service.getAllTasks({ page: 1, limit: 2 });

      expect(result.tasks).toHaveLength(2);
      expect(result.total).toBe(3);
      expect(result.totalPages).toBe(2);
    });

    it('should filter by status', () => {
      service.createTask({ title: 'Task 1', status: TaskStatus.STARTED });
      service.createTask({ title: 'Task 2', status: TaskStatus.COMPLETED });

      const result = service.getAllTasks({
        page: 1,
        limit: 10,
        status: TaskStatus.STARTED
      });

      expect(result.tasks).toHaveLength(1);
      expect(result.tasks[0].status).toBe(TaskStatus.STARTED);
    });

    it('should sort by creation date', async () => {
      const task1 = service.createTask({ title: 'First' });

      // Small delay to ensure different timestamps
      await new Promise(resolve => setTimeout(resolve, 10));

      const task2 = service.createTask({ title: 'Second' });

      const result = service.getAllTasks({
        page: 1,
        limit: 10,
        sortBy: 'createdAt',
        sortOrder: 'desc'
      });

      expect(result.tasks[0].id).toBe(task2.id);
    });
  });

  describe('updateTask', () => {
    it('should update task fields', () => {
      const task = service.createTask({ title: 'Original' });

      const updated = service.updateTask(task.id, {
        title: 'Updated',
        status: TaskStatus.COMPLETED
      });

      expect(updated.title).toBe('Updated');
      expect(updated.status).toBe(TaskStatus.COMPLETED);
    });

    it('should reject negative estimates', () => {
      const task = service.createTask({ title: 'Task' });

      expect(() => {
        service.updateTask(task.id, { estimate: -5 });
      }).toThrow('non-negative');
    });
  });

  describe('deleteTask', () => {
    it('should delete a root task', () => {
      const task = service.createTask({ title: 'Task' });
      service.deleteTask(task.id);

      expect(() => service.getTaskById(task.id)).toThrow();
    });

    it('should delete a subtask', () => {
      const parent = service.createTask({ title: 'Parent' });
      const subtask = service.createTask({
        title: 'Subtask',
        parentId: parent.id
      });

      service.deleteTask(subtask.id);

      const retrieved = service.getTaskById(parent.id);
      expect(retrieved.subtasks).toHaveLength(0);
    });
  });

  describe('calculateEstimates', () => {
    it('should calculate pending estimates', () => {
      const parent = service.createTask({
        title: 'Parent',
        estimate: 10,
        status: TaskStatus.BACKLOG
      });

      service.createTask({
        title: 'Subtask',
        parentId: parent.id,
        estimate: 5,
        status: TaskStatus.UNSTARTED
      });

      const result = service.getTaskById(parent.id);
      expect(result.estimates.pending).toBe(15);
    });

    it('should calculate in-progress estimates', () => {
      const parent = service.createTask({
        title: 'Parent',
        estimate: 10,
        status: TaskStatus.STARTED
      });

      const result = service.getTaskById(parent.id);
      expect(result.estimates.inProgress).toBe(10);
    });

    it('should calculate total estimates recursively', () => {
      const parent = service.createTask({
        title: 'Parent',
        estimate: 10
      });

      const child = service.createTask({
        title: 'Child',
        parentId: parent.id,
        estimate: 5
      });

      service.createTask({
        title: 'Grandchild',
        parentId: child.id,
        estimate: 3
      });

      const result = service.getTaskById(parent.id);
      expect(result.estimates.total).toBe(18);
    });
  });
});
