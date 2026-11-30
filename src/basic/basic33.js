/* 
	Реализуйте функцию zeroRowColumn(matrix, row, col),
	которая превращает в ноль всю строку и весь столбец матрицы, соответствующие указанным индексам.
*/

export function zeroRowColumn(matrix, row, col) {
	matrix.forEach((row_, i) => row_.forEach((val, j) => {if (i === row || j === col) row_[j] = 0}));
    return matrix
}
