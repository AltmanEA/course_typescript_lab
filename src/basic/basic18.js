/* 
	Напишите функцию second_largest(arr), находящую второе максимальное значение в массиве.
	Если такого элемента нет - вернуть null.
	Функцию сортировки использовать нельзя, можно использовать циклы while или for.
*/

// А как обрабатывать дубли?
export function second_largest(arr) {
  let firstBiggest = -Infinity
  let secondBiggest = -Infinity

  for (let i = 0; i < arr.length; i++){
  	if (firstBiggest < arr[i]){
  		secondBiggest = firstBiggest
  		firstBiggest = arr[i]
  	}

  	else if (secondBiggest < arr[i] && firstBiggest > arr[i]){
  		secondBiggest = arr[i]
  	}
  }

  return secondBiggest === -Infinity ? null : secondBiggest
}

