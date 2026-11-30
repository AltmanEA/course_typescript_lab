/* 
	Напишите функцию matrixMultiplication(A, B), выполняющую перемножение матриц А и В.
*/

export function matrixMultiplication(A, B) {
	const getCol = (matrix, j) => matrix.map(row => row[j]);
	// 0 начальное значение для sum иначе он просто приметего за первый элемент
	const scalarVecProd = (vec1, vec2, i) => vec1.reduce((sum, val, i) => sum + val * vec2[i], 0);

  return A.map(
  	row_A => B[0].map(
  		(_, j) => scalarVecProd(row_A, getCol(B, j)) // range(len(B[0])). Перебираем строку матрицы B[] чтоб получить индексы
  		)
  	)
}
