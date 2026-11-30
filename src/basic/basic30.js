/* 
	РРеализуйте функцию extractUniqueValues(arr1, arr2),
	которая берет уникальные элементы первого массива и 
	помещает их в конец второго массива с помощью методов indexOf и push.
*/

export function extractUniqueValues(arr1, arr2) {
    const uq = [];
    for (const elem of arr1){
    	if (uq.indexOf(elem) === -1){
    		uq.push(elem)
    		if (arr2.indexOf(elem) === -1) arr2.push(elem);
    	}
    }

    return arr2
}

