export class Person {
    constructor(name, id, purpose) {
        this.name = name;
        this.id = id;
        this.purpose = purpose;
    }
    toString() {
        return `${this.name} (ID: ${this.id}) - ${this.purpose}`;
    }
}
