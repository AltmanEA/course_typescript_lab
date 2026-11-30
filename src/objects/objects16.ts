/* 
	Реализовать функцию 
    addToCollection<T, K extends string>(obj: Record<K, T[]>, collectionName: K, element: T): Record<K, T[]>, 
    которая добавляет элемент в существующую коллекцию в объекте.
*/

export function _addToCollection<T, K extends string>(
  obj: Record<K, T[]>,
  collectionName: K,
  element: T,
): Record<K, T[]> {
  obj[collectionName].push(element);
  return obj;
}

export function addToCollection<T, K extends string>(
  obj: Record<K, T[]>,
  collectionName: K,
  element: T,
): Record<K, T[]> {
  return {
    ...obj,
    [collectionName]: [...obj[collectionName], element], // собрали новый из старого + новый элемент
  };
}
