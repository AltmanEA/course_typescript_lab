/* 
	Реализуйте функцию removeDuplicates(arr), которая удаляет повторяющиеся элементы из массива
	с помощью методов indexOf и push.
*/

export function removeDuplicates(arr) {

	const uniqueArr = [];
	for (const elem of arr){
		if (uniqueArr.indexOf(elem) === -1) uniqueArr.push(elem);
	}
	return uniqueArr;
}
