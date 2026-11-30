/* 
	Реализовать функцию some, которая принимает массив и функцию-callback. 
	Callback принимает один элемент массива и возвращает true или false. 
	Функция some должна вернуть true, если хотя бы один элемент массива вернул true в callback. 
	Нельзя использовать метод массивов some.
*/

export function some(arr, callback) {
	for (const elem of arr){
		if (callback(elem)){
			return true
		}
	}

	return false;
}



