import { type ITaskModel } from "../model/TaskModel";

export interface ITaskController {
  addTask(title: string): void;
  toggleTaskStatus(id: number): void;
  deleteTask(id: number): void;
  getTasks(): any[];
}

export class TaskController implements ITaskController {
  private model: ITaskModel;

  constructor(model: ITaskModel) {
    this.model = model;
  }

  /**
   * Добавление задачи
   * @param title Наименование задачи
   */
  addTask(title: string): void {
    this.model.addTask(title);
  }

  /**
   * Переключение статуса задачи
   * @param id Идентификатор задачи
   */
  toggleTaskStatus(id: number): void {
    this.model.toggleTaskStatus(id);
  }

  /**
   * Удаление задачи
   * @param id Идентификатор задачи
   */
  deleteTask(id: number): void {
    this.model.deleteTask(id);
  }

  /**
   * Получение всех задач
   * @returns Список задач
   */
  getTasks(): any[] {
    return this.model.getTasks();
  }
}
