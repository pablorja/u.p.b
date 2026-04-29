const prompt = require('prompt-sync')();
const tareas = [];

const mostrarTareas = (lista, titulo) => {
    console.log(`\n${titulo}`);
    if (!lista.length) {
        console.log('No hay tareas \n');
        return;
    }
    lista.forEach((t, i) => {
        console.log(`${i + 1}. ${t.titulo} - ${t.descripcion}`);
        console.log(`   ${t.completada ? ' Completa' : 'sin completar'}\n`);
    });
    console.log();
};

const acciones = {
    1: () => {
        tareas.push({
            titulo: prompt('Título: '),
            descripcion: prompt('Descripción: '),
            completada: false
        });
        console.log('✓ Tarea creada!\n');
    },
    2: () => {
        const opt = prompt('1-Completadas / 2-No completadas: ');
        const filtradas = tareas.filter(t => t.completada === (opt === '1'));
        mostrarTareas(filtradas, opt === '1' ? '--- COMPLETADAS ---' : '--- NO COMPLETADAS ---');
    },
    3: () => mostrarTareas(tareas, '-TODAS LAS TAREAS'),
    4: () => { console.log('\nsalir'); return false; }
};

console.log('=== Gestor de Tareas ===\n');
let activo = true;
while (activo) {
    console.log('1. Crear  2. Filtrar  3. Ver todas  4. Salir');
    const opcion = prompt('Opción: ');
    activo = (acciones[opcion]?.() !== false) && opcion !== '4';
}

console.log('¡Hasta luego!');
//comentario de prueba para taller 3