/* 
	Реализуйте функцию diagonalSum(matrix), которая вычисляет сумму элементов главной диагонали матрицы.
*/

export function diagonalSum(matrix) {
	let sum = 0;
	//matrix.forEach((row, i) => row.forEach((val, j) => {if (i === j) sum += val}))
	matrix.forEach((row, i) => sum += row[i])
	return sum;
}
