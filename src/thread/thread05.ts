/* 
	Допишите функцию создания даты с валидацией неверного формата. 
  При неверном формате должно генерироваться исключение с сообщением "Invalid date format".
*/

export function createValidDate(dateString: string): Date {
  // Ваш код здесь (3-4 строки)
  const date = new Date(dateString);
  if (date.toDateString() === "Invalid Date")
    // Проверить на Invalid Date
    throw new Error("Invalid date format");

  // Или можно так
  /*
  if (Number.isNaN(date.getTime()))
    throw new Error("Invalid date format");
  */
  return date;
}
