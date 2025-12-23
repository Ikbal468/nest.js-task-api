import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
export declare class TasksController {
    private readonly tasksService;
    constructor(tasksService: TasksService);
    create(dto: CreateTaskDto): import("./task.interface").Task;
    findAll(): import("./task.interface").Task[];
    findOne(id: string): import("./task.interface").Task;
    update(id: string, dto: UpdateTaskDto): import("./task.interface").Task;
    delete(id: string): {
        message: string;
    };
}
