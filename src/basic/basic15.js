/* 
	Напишите функцию swap_first_last(arr), меняющую местами первый и последний элемент массива. 
	Функция не должна использовать функции высших порядков и оператор ..., также она не должна изменять исходный массив, 
	можно использовать циклы while или for.
*/

export function swap_first_last(arr) {
	if (arr.length < 2) return 1; // Пусть будет ошибкой если нечегл менять
	if (arr.length === 2) return arr.slice().reverse() // аналог arr[:].reverse()

    const new_arr = [arr[arr.length - 1]];

    for (let i = 1; i < (arr.length - 1); i++){
    	new_arr.push(arr[i])
    }

    new_arr.push(arr[0]);
    return new_arr
}
