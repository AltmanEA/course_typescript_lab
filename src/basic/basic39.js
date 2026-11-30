/* 
	Реализовать функцию all, которая принимает массив и функцию-callback. 
	Callback принимает один элемент массива и возвращает true или false. 
	Функция all должна вернуть true, если все элементы массива вернули true в callback. Нельзя использовать метод массивов every.
*/

export function all(arr, callback) {
	for (const elem of arr)
		if (!callback(elem))
			return false
		
	return true;
}

