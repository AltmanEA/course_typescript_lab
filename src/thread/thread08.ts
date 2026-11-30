/* 
	Допишите функцию, которая выполняет массив функций и возвращает массив результатов, обрабатывая ошибки отдельных функций.
*/

export function _executeFunctionsSafely(
  functions: (() => any)[],
): { result?: any; error?: string }[] {
  const results: { result?: any; error?: string }[] = [];
  // Ваш код здесь (5-7 строк)
  // Выполнить каждую функцию, поймать ошибки
  // Для успешных результатов: { result: значение }
  // Для ошибок: { error: сообщение_ошибки }
  return results;
}

export function executeFunctionsSafely(
  functions: (() => any)[],
): { result?: any; error?: string }[] {
  return functions.map((func) => {
    try {
      return { result: func() };
    } catch (err) {
      return { error: err instanceof Error ? err.message : String(err) };
    }
  });
}
