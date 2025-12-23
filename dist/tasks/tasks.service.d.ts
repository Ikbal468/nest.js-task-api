import { Task } from './task.interface';
export declare class TasksService {
    private tasks;
    private idCounter;
    create(task: Omit<Task, 'id'>): Task;
    findAll(): Task[];
    findOne(id: number): Task;
    update(id: number, updatedData: Partial<Task>): Task;
    delete(id: number): void;
}
