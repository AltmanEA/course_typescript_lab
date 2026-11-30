/* 
	Функция add должна добавлять переданное значение к предыдущему значению, но она работает некорректно. 
    Почему? Исправьте ошибку.
*/

const calculator = {
  previousValue: 0,
  // this стрелочной функции смотрит непонятно куда
  _add: (value: number, self: any = calculator) => {
    return (self.previousValue += value);
  },

  // Или сделать простой метод-функцию
  add(value: number): number {
    return (this.previousValue += value);
  },
};

export function add(value: number) {
  return calculator.add(value);
}
