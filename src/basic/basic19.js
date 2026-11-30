/* 
	Реализуйте функцию sum_positive(arr), которая складывает положительные элементы массива.
	Функция не должна использовать функции высших порядков, можно использовать циклы while или for.
*/

export function sum_positive(arr) {
	let res = 0
	for (let i = 0; i < arr.length; i++){
		if (arr[i] > 0){
			res += arr[i]
		}
	}

	return res
}


