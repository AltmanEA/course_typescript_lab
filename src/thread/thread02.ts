/* 
	Допишите функцию парсинга JSON, чтобы она возвращала null при некорректном JSON и логировала ошибку.
*/

export function parseJsonSafely(jsonString: string): any | null {
  // Ваш код здесь (3-5 строк)
  const log = (err: string): void => {
    console.error(err);
  };
  try {
    return JSON.parse(jsonString);
  } catch (exp) {
    log(`Ошибка парсинга: ${exp}`);
    return null;
  }
}
