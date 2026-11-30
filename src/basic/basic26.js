/* 
	Реализуйте функцию splitAndMergeStrings(strArr), которая принимает массив строк, 
	разбивает каждую строку пополам, затем соединяет полученные части обратно в один массив. 
	При разбиении строк нечетной длины первая часть должна быть длины на 1 больше второй части. 
	Строки из одно символа не должны разбиваться.
*/

export function splitAndMergeStrings(strArr) {
	const newArr = [];
	for (let str of strArr){
		if (str.length > 1) {
			let mid = Math.ceil(str.length / 2);
			newArr.push(str.slice(0, mid), str.slice(mid));
		}

		else
			newArr.push(str);
	}
  return newArr
}


