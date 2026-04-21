const express = require('express');
const app = express();
const PORT = 3000;
const cors = require('cors');

app.use(cors()); // Esto permite que tu HTML hable con tu servidor
app.use(express.json());

// Base de datos en memoria
let tareas = [
    { id: 1, titulo: 'Aprender Node.js', completada: false },
    { id: 2, titulo: 'Construir mi primera API', completada: false }
];

// 1. OBTENER TODAS LAS TAREAS
app.get('/tasks', (req, res) => {
    res.json(tareas);
});

// 2. CREAR UNA TAREA
app.post('/tasks', (req, res) => {
    if (!req.body.titulo) {
        return res.status(400).json({ mensaje: "El título es obligatorio" });
    }

    const nuevaTarea = {
        id: tareas.length > 0 ? tareas[tareas.length - 1].id + 1 : 1,
        titulo: req.body.titulo,
        completada: false
    };
    tareas.push(nuevaTarea);
    res.status(201).json(nuevaTarea);
});

// 3. ACTUALIZAR UNA TAREA
app.put('/tasks/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = tareas.findIndex(t => t.id === id);

    if (index !== -1) {
        tareas[index].titulo = req.body.titulo || tareas[index].titulo;
        tareas[index].completada = req.body.completada !== undefined ? req.body.completada : tareas[index].completada;
        res.json(tareas[index]);
    } else {
        res.status(404).json({ mensaje: "Tarea no encontrada" });
    }
});

// 4. ELIMINAR UNA TAREA
app.delete('/tasks/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const existe = tareas.some(t => t.id === id);
    
    if (existe) {
        tareas = tareas.filter(t => t.id !== id);
        res.status(204).send();
    } else {
        res.status(404).json({ mensaje: "No se puede eliminar: Tarea no encontrada" });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor listo en http://localhost:${PORT}`);
});