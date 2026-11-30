/* 
	Реализуйте функцию even_elements(arr), которая возвращает новый список,
	содержащий только четные элементы исходного списка. 
	Функция не должна использовать функции высших порядков, можно использовать циклы while или for.
*/

export function even_elements(arr) {
	let even_arr = [];
	for (let i = 0; i < arr.length; i++){
		if (arr[i] % 2 === 0)
			even_arr.push(arr[i])
	}

    return even_arr;
}
