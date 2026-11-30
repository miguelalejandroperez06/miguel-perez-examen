import garantiasModel from '../models/garantias.model.js';

class GarantiasController {
    mostrarTodos() {
        return new Promise(async (resolve, reject) => {
            try {
                const garantias = await garantiasModel.todos();
                return resolve({
                    data: garantias,
                    message: "Garantías obtenidas exitosamente"
                });
            } catch (error) {
                return reject({
                    data: null,
                    message: "Error al obtener las garantías"
                });
            }
        });
    }

    mostrarUno(id) {
        return new Promise(async (resolve, reject) => {
            try {
                const garantia = await garantiasModel.uno(id);
                if (!garantia) {
                    return reject({
                        data: null,
                        message: "Garantía no encontrada"
                    });
                }
                return resolve({
                    data: garantia,
                    message: "Garantía encontrada"
                });
            } catch (error) {
                return reject({
                    data: null,
                    message: "Error al buscar la garantía"
                });
            }
        });
    }

    crear(ventaId, equipoId, meses_cobertura, fecha_vencimiento, estado, observaciones) {
        return new Promise(async (resolve, reject) => {
            try {
                if (!ventaId || !equipoId || !fecha_vencimiento) {
                    return reject({
                        data: null,
                        message: "Faltan datos obligatorios de la garantía"
                    });
                }
                const result = await garantiasModel.crear(ventaId, equipoId, meses_cobertura, fecha_vencimiento, estado, observaciones);
                return resolve({
                    data: {
                        id: result.insertId,
                        ventaId,
                        equipoId,
                        meses_cobertura: meses_cobertura || 12,
                        fecha_vencimiento,
                        estado: estado || 'activa',
                        observaciones: observaciones || null
                    },
                    message: "Garantía registrada exitosamente"
                });
            } catch (error) {
                return reject({
                    data: null,
                    message: "Error al registrar la garantía"
                });
            }
        });
    }

    editar(id, ventaId, equipoId, meses_cobertura, fecha_vencimiento, estado, observaciones) {
        return new Promise(async (resolve, reject) => {
            try {
                if (!ventaId || !equipoId || !meses_cobertura || !fecha_vencimiento || !estado) {
                    return reject({
                        data: null,
                        message: "Faltan datos obligatorios para actualizar la garantía"
                    });
                }
                const result = await garantiasModel.actualizar(id, ventaId, equipoId, meses_cobertura, fecha_vencimiento, estado, observaciones);
                if (result.affectedRows === 0) {
                    return reject({
                        data: null,
                        message: "No se encontró la garantía a actualizar"
                    });
                }
                return resolve({
                    data: { id, ventaId, equipoId, meses_cobertura, fecha_vencimiento, estado, observaciones: observaciones || null },
                    message: "Garantía actualizada exitosamente"
                });
            } catch (error) {
                return reject({
                    data: null,
                    message: "Error al actualizar la garantía"
                });
            }
        });
    }

    eliminar(id) {
        return new Promise(async (resolve, reject) => {
            try {
                const result = await garantiasModel.eliminar(id);
                if (result.affectedRows === 0) {
                    return reject({
                        data: null,
                        message: "No se encontró la garantía a eliminar"
                    });
                }
                return resolve({
                    data: null,
                    message: "Garantía eliminada exitosamente"
                });
            } catch (error) {
                return reject({
                    data: null,
                    message: "Error al eliminar la garantía"
                });
            }
        });
    }
}

export default new GarantiasController();