/* 
	Класс Penguin должен быть совместим с Bird по возвращаемому типу и выводить в консоль "Cannot fly".
*/

export class Bird {
  fly(): Bird {
    console.log("Flying");
    return this;
  }
}

export class Penguin extends Bird {
  override fly(): Penguin {
    // это кстати нарушение L в SOLID
    console.log("Cannot fly");
    return this;
  }
}
