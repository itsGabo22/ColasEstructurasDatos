export class Person {
  name: string;
  id: string;
  purpose: string;

  constructor(name: string, id: string, purpose: string) {
    this.name = name;
    this.id = id;
    this.purpose = purpose;
  }

  toString(): string {
    return `${this.name} (ID: ${this.id}) - ${this.purpose}`;
  }
}
