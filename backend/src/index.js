const express = require('express');
const cors = require('cors');
const pool = require('./db');

const app = express();
app.use(cors());
app.use(express.json());

// 1. Listar Clientes
app.get('/api/clientes', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM clientes ORDER BY id DESC');
        res.json(rows);
    } catch (error) { res.status(500).json({ error: error.message }); }
});

// 2. Crear Cliente
app.post('/api/clientes', async (req, res) => {
    const { nombre, documento, correo, estado } = req.body;

    if (!nombre || nombre.length < 3) return res.status(400).json({ message: 'Nombre debe tener mín 3 letras' });
    if (!documento || documento.length < 6) return res.status(400).json({ message: 'Documento inválido (min 6)' });

    try {
        const [result] = await pool.query(
            'INSERT INTO clientes (nombre, documento, correo, estado) VALUES (?, ?, ?, ?)',
            [nombre, documento, correo, estado]
        );
        res.status(201).json({ id: result.insertId, ...req.body });
    } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') return res.status(400).json({ message: 'El documento ya existe' });
        res.status(500).json({ error: error.message });
    }
});

// 3. Editar Cliente
app.put('/api/clientes/:id', async (req, res) => {
    const { nombre, documento, correo, estado } = req.body;
    try {
        const [result] = await pool.query(
            'UPDATE clientes SET nombre=?, documento=?, correo=?, estado=? WHERE id=?',
            [nombre, documento, correo, estado, req.params.id]
        );
        if (result.affectedRows === 0) return res.status(404).json({ message: 'Cliente no encontrado' });
        res.json({ message: 'Actualizado' });
    } catch (error) { res.status(500).json({ error: error.message }); }
});

// 4. Eliminar Cliente
app.delete('/api/clientes/:id', async (req, res) => {
    try {
        const [result] = await pool.query('DELETE FROM clientes WHERE id=?', [req.params.id]);
        if (result.affectedRows === 0) return res.status(404).json({ message: 'No encontrado' });
        res.json({ message: 'Eliminado' });
    } catch (error) { res.status(500).json({ error: error.message }); }
});

app.listen(3000, () => console.log('Servidor OK en puerto 3000'));