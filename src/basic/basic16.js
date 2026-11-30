/* 
	Реализуйте функцию reverse_list(arr), которая переворачивает порядок элементов массива.
	Функция не должна использовать функции высших порядков, можно использовать циклы while или for.
*/

// БУду считать, что нужно в том же массиве это сделать
export function reverse_list(arr) {
    // return arr.slice().reverse()
    let temp;
    for (let i = 0; i < Math.trunc(arr.length / 2); i++){
    	temp = arr[i]
    	arr[i] = arr[arr.length - 1 - i]
    	arr[arr.length - 1 - i] = temp
    }

    return arr
}

