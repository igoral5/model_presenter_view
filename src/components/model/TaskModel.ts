import type { IEvent } from "../events/EventBroker";
import { Task, type ITask } from "./Task";

export interface ITaskModel {
  addTask(title: string): ITask;
  getTasks(): ITask[];
  getTaskById(id: number): ITask | undefined;
  toggleTaskStatus(id: number): void;
  deleteTask(id: number): void;
}

export class TaskModel {
  private tasks: Task[] = [];
  private nextId: number = 1;
  public eventBroker: IEvent;

  constructor(eventBroker: IEvent) {
    this.eventBroker = eventBroker;
  }

  /**
   * Добавляет задачу
   * @param title Наименование задачи
   * @returns Задачу
   */
  addTask(title: string): Task {
    const task = new Task(this.nextId++, title);
    this.tasks.push(task);
    this.notifyUpdate();
    return task;
  }

  /**
   * Возвращает список задач
   * @returns Список задач
   */
  getTasks(): Task[] {
    return [...this.tasks];
  }

  /**
   * Получение заадчи по её идентификатору
   * @param id Идентификатор задачи
   * @returns Задачу
   */
  getTaskById(id: number): Task | undefined {
    return this.tasks.find((task) => task.id === id);
  }

  /**
   * Изменит статус задачи
   * @param id Идентификатор задачи
   */
  toggleTaskStatus(id: number): void {
    const task = this.getTaskById(id);
    if (task) {
      task.completed = !task.completed;
      this.notifyUpdate();
    }
  }

  /**
   * Удаляет задачу
   * @param id Идентификатор задачи
   */
  deleteTask(id: number): void {
    this.tasks = this.tasks.filter((task) => task.id !== id);
    this.notifyUpdate();
  }

  /**
   * Сообщает об обновлении
   */
  private notifyUpdate(): void {
    this.eventBroker.trigger("update", this.tasks);
  }
}
