/* 
	Создайте функцию, которая собирает объект из двух массивов: массива ключей и массива значений.
*/

export function fromArrays<T, K extends string>(
  keys: K[],
  values: T[],
): Record<K, T> {
  const minLen = Math.min(keys.length, values.length);
  const zip = (kArr: K[], vArr: T[]) =>
    kArr.slice(0, minLen).map((k, ind) => [k, vArr[ind]]);
  return Object.fromEntries(zip(keys, values));
}
