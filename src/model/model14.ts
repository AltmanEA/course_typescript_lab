/* 
	Метод save класса UserDatabase должен принимать более широкий тип параметров. 
  Метод save должен сохранять данные любого типа и выводить в консоль сообщение "Saving any data".
*/

export class Database {
  save(data: object): void {
    console.log("Saving object");
  }
}

export class UserDatabase extends Database {
  private data: any[] = [];

  override save(data: any): void {
    this.data.push(data);
    console.log("Saving any data");
  }
}
