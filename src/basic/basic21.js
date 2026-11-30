/* 	
	Напишите функцию capitalize_words(sentence), которая принимает предложение и возвращает его,
	преобразовав первую букву каждого слова в заглавную.
	Подсказка: разбить предложение на слова можно с помощью метода split, соединить слова с помощью метода join.
	Для обработки массива слов используйте цикл.
*/

export function capitalize_words(sentence) {
	let wrds = sentence.split(" ");
	for (let i = 0; i < wrds.length; i++) {
	if (wrds[i]) {
		wrds[i] = wrds[i][0].toUpperCase() + wrds[i].slice(1);
		}
	}

	return wrds.join(" ");
}
