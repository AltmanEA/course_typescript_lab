/* 
	Реализовать функцию find, которая принимает массив и функцию-callback.
	Функция-callback должна принмать элемент массива и возвращать true, если элемент должен быть включен в новый массив,
	и false в противном случае.
	Функция find должна вернуть первый элемент массива, для которого функция-callback возвращает true,
	и undefined в противном случае. Метод массивов find использовать нельзя.
*/

export function find(arr, callback) {

	for (const elem of arr){
		if (callback(elem))
			return elem
	}

    return undefined;
}



