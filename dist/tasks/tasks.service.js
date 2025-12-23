"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TasksService = void 0;
const common_1 = require("@nestjs/common");
let TasksService = class TasksService {
    tasks = [];
    idCounter = 1;
    create(task) {
        const newTask = {
            id: this.idCounter++,
            ...task,
        };
        this.tasks.push(newTask);
        return newTask;
    }
    findAll() {
        return this.tasks;
    }
    findOne(id) {
        const task = this.tasks.find(t => t.id === id);
        if (!task) {
            throw new common_1.NotFoundException('Task not found');
        }
        return task;
    }
    update(id, updatedData) {
        const task = this.findOne(id);
        Object.assign(task, updatedData);
        return task;
    }
    delete(id) {
        const index = this.tasks.findIndex(t => t.id === id);
        if (index === -1) {
            throw new common_1.NotFoundException('Task not found');
        }
        this.tasks.splice(index, 1);
    }
};
exports.TasksService = TasksService;
exports.TasksService = TasksService = __decorate([
    (0, common_1.Injectable)()
], TasksService);
//# sourceMappingURL=tasks.service.js.map