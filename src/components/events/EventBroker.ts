type EventHandler = (...args: any[]) => void;

export interface IEvent {
    on(event: string, handler: EventHandler): void;
    off(event: string, handler: EventHandler): void;
    trigger(event: string, ...args: any[]): void;
}

export class EventBroker implements IEvent {
  private handlers: Map<string, EventHandler[]> = new Map();

  /**
   * Подписка на событие
   * @param event Наименование события
   * @param handler Обработчик
   */
  on(event: string, handler: EventHandler): void {
    if (!this.handlers.has(event)) {
      this.handlers.set(event, []);
    }
    this.handlers.get(event)?.push(handler);
  }

  /**
   * Отписка от события
   * @param event Наименование события
   * @param handler Обработчик
   */
  off(event: string, handler: EventHandler): void {
    const handlers = this.handlers.get(event);
    if (handlers) {
      this.handlers.set(
        event,
        handlers.filter((h) => h !== handler),
      );
    }
  }

  /**
   * Вызов события
   * @param event Наименование события
   * @param args Аргументы
   */
  trigger(event: string, ...args: any[]): void {
    const handlers = this.handlers.get(event);
    if (handlers) {
      handlers.forEach((handler) => handler(...args));
    }
  }
}
