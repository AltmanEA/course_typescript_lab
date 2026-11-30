/* 
	Дописать функцию getUserProfile, которая параллельно получает пользователя, его данные и настройки.
*/

import { fetchUser, fetchUserData, fetchUserSettings } from "./promises";
import type { User } from "./thread07";

export function getUserProfile(id: number): Promise<{
  user: User;
  data: User;
  settings: { theme: string }; // у нас какие то проблемы с типом User
}> {
  // TODO: Реализовать параллельное выполнение трех запросов
  return Promise.all([
    fetchUser(id),
    fetchUserData(id),
    fetchUserSettings(id),
  ]).then(([user, data, settings]) => ({ user, data, settings }));
}
