import { Person } from './Person.js';
import { FileProcessor } from './FileProcessor.js';
async function main() {
    const corresponsal = new FileProcessor();
    console.log('============================================================');
    console.log('Corresponsal Bancolombia — Simulación de fila en ventanilla');
    console.log('Demostración: cola FIFO de personas (Corresponsal UCC)');
    console.log('============================================================\n');
    console.log('Estado inicial:');
    corresponsal.mostrarCola();
    // Llegan clientes (en este orden)
    corresponsal.llegarCliente(new Person('Juan Pérez', '1001', 'Pago servicios'));
    corresponsal.llegarCliente(new Person('María Gómez', '1002', 'Retiros'));
    corresponsal.llegarCliente(new Person('Andrés López', '1003', 'Apertura de cuenta'));
    corresponsal.llegarCliente(new Person('Camila Ruiz', '1004', 'Depósito'));
    console.log('\nDespués de la llegada de clientes:');
    corresponsal.mostrarCola();
    console.log('\nOperación front():', corresponsal.front()?.toString());
    // Atender primero
    await corresponsal.atenderCliente();
    console.log('\nFila después de atender uno:');
    corresponsal.mostrarCola();
    console.log('\nTamaño de la fila:', corresponsal.size());
    console.log('Último en la fila:', corresponsal.rear()?.toString());
    // Atender todos
    console.log('\nIniciando atención completa (Corresponsal Bancolombia)...');
    while (!corresponsal.isEmpty()) {
        await corresponsal.atenderCliente();
    }
    console.log('\nTodos los clientes han sido atendidos. ¡Fila vacía!');
    corresponsal.mostrarCola();
}
main().catch(console.error);
