/* 
	Реализуйте функцию removeFirstOccurrence(arr, value), которая удаляет первое вхождение указанного элемента из массива
*/

export function removeFirstOccurrence (arr, value) {
	let ind = arr.indexOf(value);
	if (ind !== -1)
		arr.splice(ind, 1)

  return arr 
}
