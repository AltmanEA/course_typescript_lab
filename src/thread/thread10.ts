/* 
	Реализовать функцию XXX
*/

export class NestedValidationError extends Error {
  constructor(
    message: string,
    public path: string[],
  ) {
    super(message);
    this.name = "NestedValidationError";
  }
}

export interface Address {
  street: string;
  city: string;
}

export interface Person {
  name: string;
  age: number;
  address: Address;
}

export function validatePerson(person: Person): void {
  // Ваш код здесь (10-12 строк)
  // Для ошибок указать путь в path
  // Проверить name (не пустой)
  if (!person.name) {
    throw new NestedValidationError("Name is required", ["name"]);
  }
  // Проверить age (>= 0)
  if (person.age < 0) {
    throw new NestedValidationError("Age must be > 0", ["age"]);
  }
  // Проверить address.street (не пустой)
  if (!person.address?.street) {
    throw new NestedValidationError("Street is required", [
      "address",
      "street",
    ]);
  }
  // Проверить address.city (не пустой)
  if (!person.address?.city) {
    throw new NestedValidationError("City is required", ["address", "city"]);
  }
}
