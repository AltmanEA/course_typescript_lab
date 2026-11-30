/* 
	Напишите функцию find_max(arr), которая находит максимальное значение в списке чисел. Функция не должна использовать функции высших порядков, можно использовать циклы while или for.
*/

export function find_max(arr) {
    let val = arr[0]
    for (let i = 1; i < arr.length; i++)
    	val = val < arr[i] ? arr[i] : val

    return val
}


