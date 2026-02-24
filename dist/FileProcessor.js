import { Queue } from './Queue.js';
export class FileProcessor {
    constructor() {
        this.servedCount = 0;
        this.queue = new Queue();
    }
    llegarCliente(person) {
        this.queue.enqueue(person);
        console.log(`\n[+ Cliente en línea] ${person.toString()}`);
        console.log(`  → Personas en la fila: ${this.queue.size()} (Corresponsal Bancolombia)`);
    }
    async atenderCliente() {
        const next = this.queue.front();
        if (!next) {
            console.log('\nNo hay clientes en la fila.');
            return undefined;
        }
        const total = this.servedCount + this.queue.size();
        const currentIndex = this.servedCount + 1;
        console.log('\n============================================================');
        console.log('Corresponsal Bancolombia — Atención en ventanilla');
        console.log('------------------------------------------------------------');
        console.log(`Atendiendo cliente ${currentIndex}/${total}: ${next.name} (ID: ${next.id})`);
        console.log(`Motivo: ${next.purpose}`);
        console.log('------------------------------------------------------------');
        // Simula tiempo de atención
        await new Promise((res) => setTimeout(res, 700));
        const served = this.queue.dequeue();
        this.servedCount += served ? 1 : 0;
        console.log(`Atendido (${currentIndex}/${total}): ${served?.toString()}`);
        console.log(`  → Quedan ${this.queue.size()} persona(s) en la fila`);
        console.log('============================================================');
        return served;
    }
    mostrarCola() {
        const arr = this.queue.toArray();
        console.log('\nFila actual:');
        if (arr.length === 0) {
            console.log('  [vacía]');
            return;
        }
        arr.forEach((p, i) => {
            console.log(`  ${i + 1}. ${p.toString()}`);
        });
    }
    size() {
        return this.queue.size();
    }
    isEmpty() {
        return this.queue.isEmpty();
    }
    front() {
        return this.queue.front();
    }
    rear() {
        return this.queue.rear();
    }
}
