/* 
	Метод getInnerFunction объекта objectWithInnerFunction должен возвращать функцию, 
    которая возвращает значение свойства value. 
    Однако он работает некорректно. Почему? Исправьте ошибку.
*/

export const objectWithInnerFunction = {
  value: 10,
  // Аналогично foo пытается прочитать свойство value у getInnerFunc. Стрелочная функцция возмет this из крнтекста objectWithInnerFunction
  getInnerFunction() {
    return () => {
      return this.value;
    };
  },
};
