/* 
	Реализовать функцию 
    removeField<T, K extends keyof T>(obj: T, field: K): Omit<T, K>, 
    которая удаляет поле из объекта.
*/
//                             К подмножество свойств из T
export function _removeField<T, K extends keyof T>(
  obj: T,
  field: K,
): Omit<T, K> {
  return Object.fromEntries(
    Object.entries(obj).filter((elem) => elem[0] !== field),
  ) as Omit<T, K>;
}

export function removeField<T, K extends keyof T>(
  obj: T,
  field: K,
): Omit<T, K> {
  const { [field]: _, ...rest } = obj;
  return rest;
}

// можно еще delite
