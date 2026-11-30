/* 
	Создайте примесь с методом log, которая выводит в консоль сообщение в формате "[LOG]: <сообщение>"
*/

// по сути это декоратор класса
// TBase это сигнатура любого класса а точнее его конструктора
// декоратор принимает любой класс Base и возвращает новый класс наследник от Base
// Путает return class extends Base
// class тут безымянный класс-обертка.
export function Loggable<TBase extends new (...args: any[]) => any>(
  Base: TBase,
) {
  return class extends Base {
    log(msg: string): void {
      console.log(`[LOG]: ${msg}`);
    }
  };
}

export class User {
  name: string = "";
}

export const LoggableUser = Loggable(User);
