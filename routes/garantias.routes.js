import express from 'express';
import garantiasController from '../Controllers/garantias.controller.js';
import { verificarToken, verificarRol } from '../middlewares/auth.middleware.js';

const router = express.Router();

router.get('/', async (req, res) => {
    try {
        const response = await garantiasController.mostrarTodos();
        res.status(200).json(response);
    } catch (error) {
        res.status(400).json(error);
    }
});

router.get('/:id', async (req, res) => {
    try {
        const response = await garantiasController.mostrarUno(req.params.id);
        res.status(200).json(response);
    } catch (error) {
        res.status(404).json(error);
    }
});

router.post('/', verificarToken, verificarRol('admin', 'empleado'), async (req, res) => {
    try {
        const { ventaId, equipoId, meses_cobertura, fecha_vencimiento, estado, observaciones } = req.body;
        const response = await garantiasController.crear(ventaId, equipoId, meses_cobertura, fecha_vencimiento, estado, observaciones);
        res.status(201).json(response);
    } catch (error) {
        res.status(400).json(error);
    }
});

router.put('/:id', verificarToken, verificarRol('admin', 'empleado'), async (req, res) => {
    try {
        const { ventaId, equipoId, meses_cobertura, fecha_vencimiento, estado, observaciones } = req.body;
        const response = await garantiasController.editar(req.params.id, ventaId, equipoId, meses_cobertura, fecha_vencimiento, estado, observaciones);
        res.status(200).json(response);
    } catch (error) {
        res.status(400).json(error);
    }
});

router.delete('/:id', verificarToken, verificarRol('admin'), async (req, res) => {
    try {
        const response = await garantiasController.eliminar(req.params.id);
        res.status(200).json(response);
    } catch (error) {
        res.status(400).json(error);
    }
});

export default router;