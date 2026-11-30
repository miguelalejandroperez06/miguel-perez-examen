import express from 'express';
import mantenimientosController from '../Controllers/mantenimientos.controller.js';
import { verificarToken, verificarRol } from '../middlewares/auth.middleware.js';

const router = express.Router();

router.get('/', async (req, res) => {
    try {
        const response = await mantenimientosController.mostrarTodos();
        res.status(200).json(response);
    } catch (error) {
        res.status(400).json(error);
    }
});

router.get('/:id', async (req, res) => {
    try {
        const response = await mantenimientosController.mostrarUno(req.params.id);
        res.status(200).json(response);
    } catch (error) {
        res.status(404).json(error);
    }
});

router.post('/', verificarToken, verificarRol('admin', 'empleado'), async (req, res) => {
    try {
        const { equipoId, clienteId, descripcion, costo, estado } = req.body;
        const response = await mantenimientosController.crear(equipoId, clienteId, descripcion, costo, estado);
        res.status(201).json(response);
    } catch (error) {
        res.status(400).json(error);
    }
});

router.put('/:id', verificarToken, verificarRol('admin', 'empleado'), async (req, res) => {
    try {
        const { equipoId, clienteId, descripcion, costo, estado } = req.body;
        const response = await mantenimientosController.editar(req.params.id, equipoId, clienteId, descripcion, costo, estado);
        res.status(200).json(response);
    } catch (error) {
        res.status(400).json(error);
    }
});

router.delete('/:id', verificarToken, verificarRol('admin'), async (req, res) => {
    try {
        const response = await mantenimientosController.eliminar(req.params.id);
        res.status(200).json(response);
    } catch (error) {
        res.status(400).json(error);
    }
});

export default router;