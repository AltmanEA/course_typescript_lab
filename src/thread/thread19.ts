/* 
	Дописать функцию fetchUserWithTimeout, которая отклоняет промис, если запрос занимает больше 100ms.
*/

import { fetchUser, type User } from "./promises";

export function fetchUserWithTimeout(id: number, timeout = 100): Promise<User> {
  // TODO: Добавить таймаут для промиса
  let timer: ReturnType<typeof setTimeout>; // объявляем таймер

  const timerPromise = new Promise<never>((_, reject) => {
    // Конструктор промиса принимае executor(resolve, reject)
    timer = setTimeout(() => {
      reject(new Error("Request timeout"));
    }, timeout);
  });

  return Promise.race([fetchUser(id), timerPromise]).finally(() => {
    clearTimeout(timer);
  });
}
