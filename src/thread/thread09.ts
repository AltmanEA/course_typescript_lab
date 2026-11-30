/* 
	 Допишите функцию withRetry, 
   которая пытается выполнить операцию несколько раз перед тем как сдаться.
*/

export async function withRetry<T>(
  operation: () => Promise<T>,
  maxAttempts: number = 3,
): Promise<T> {
  let lastError: Error = new Error("final error");
  // Ваш код здесь (8-10 строк)
  // Попытаться выполнить операцию maxAttempts раз
  // Если все попытки неудачны, бросить последнюю ошибку
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await operation();
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));
    }
  }
  throw lastError;
}
