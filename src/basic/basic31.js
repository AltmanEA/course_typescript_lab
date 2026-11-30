/* 
	Реализуйте функцию transposeMatrix(matrix), которая транспонирует матрицу (меняет строки и столбцы местами).
*/

export function transposeMatrix(matrix) {	
	const MAX_ROW = matrix.length;
	const MAX_COL = matrix[0].length;
	const t_matrix = [];
	for (let j = 0; j < MAX_COL; j++){
		const new_row = [];
		for (let i = 0; i < MAX_ROW; i++)
			new_row.push(matrix[i][j]) // данные из итой строки

		t_matrix.push(new_row)
	}

	return t_matrix
}
