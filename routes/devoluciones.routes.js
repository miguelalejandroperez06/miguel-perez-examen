import express from 'express';
import devolucionesController from '../Controllers/devoluciones.controller.js';
import { verificarToken, verificarRol } from '../middlewares/auth.middleware.js';

const router = express.Router();

router.get('/', async (req, res) => {
    try {
        const response = await devolucionesController.mostrarTodos();
        res.status(200).json(response);
    } catch (error) {
        res.status(400).json(error);
    }
});

router.get('/:id', async (req, res) => {
    try {
        const response = await devolucionesController.mostrarUno(req.params.id);
        res.status(200).json(response);
    } catch (error) {
        res.status(404).json(error);
    }
});

router.post('/', verificarToken, verificarRol('admin', 'empleado'), async (req, res) => {
    try {
        const { ventaId, equipoId, motivo, monto_reembolso, estado } = req.body;
        const response = await devolucionesController.crear(ventaId, equipoId, motivo, monto_reembolso, estado);
        res.status(201).json(response);
    } catch (error) {
        res.status(400).json(error);
    }
});

router.put('/:id', verificarToken, verificarRol('admin', 'empleado'), async (req, res) => {
    try {
        const { ventaId, equipoId, motivo, monto_reembolso, estado } = req.body;
        const response = await devolucionesController.editar(req.params.id, ventaId, equipoId, motivo, monto_reembolso, estado);
        res.status(200).json(response);
    } catch (error) {
        res.status(400).json(error);
    }
});

router.delete('/:id', verificarToken, verificarRol('admin'), async (req, res) => {
    try {
        const response = await devolucionesController.eliminar(req.params.id);
        res.status(200).json(response);
    } catch (error) {
        res.status(400).json(error);
    }
});

export default router;