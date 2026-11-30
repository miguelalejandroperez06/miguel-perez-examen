import devolucionesModel from '../models/devoluciones.model.js';

class DevolucionesController {
    mostrarTodos() {
        return new Promise(async (resolve, reject) => {
            try {
                const devoluciones = await devolucionesModel.todos();
                return resolve({
                    data: devoluciones,
                    message: "Devoluciones obtenidas exitosamente"
                });
            } catch (error) {
                return reject({
                    data: null,
                    message: "Error al obtener las devoluciones"
                });
            }
        });
    }

    mostrarUno(id) {
        return new Promise(async (resolve, reject) => {
            try {
                const devolucion = await devolucionesModel.uno(id);
                if (!devolucion) {
                    return reject({
                        data: null,
                        message: "Devolución no encontrada"
                    });
                }
                return resolve({
                    data: devolucion,
                    message: "Devolución encontrada"
                });
            } catch (error) {
                return reject({
                    data: null,
                    message: "Error al buscar la devolución"
                });
            }
        });
    }

    crear(ventaId, equipoId, motivo, monto_reembolso, estado) {
        return new Promise(async (resolve, reject) => {
            try {
                if (!ventaId || !equipoId || !motivo || monto_reembolso === undefined) {
                    return reject({
                        data: null,
                        message: "Faltan datos obligatorios de la devolución"
                    });
                }
                const result = await devolucionesModel.crear(ventaId, equipoId, motivo, monto_reembolso, estado);
                return resolve({
                    data: {
                        id: result.insertId,
                        ventaId,
                        equipoId,
                        motivo,
                        monto_reembolso,
                        estado: estado || 'pendiente'
                    },
                    message: "Devolución registrada exitosamente"
                });
            } catch (error) {
                return reject({
                    data: null,
                    message: "Error al registrar la devolución"
                });
            }
        });
    }

    editar(id, ventaId, equipoId, motivo, monto_reembolso, estado) {
        return new Promise(async (resolve, reject) => {
            try {
                if (!ventaId || !equipoId || !motivo || monto_reembolso === undefined || !estado) {
                    return reject({
                        data: null,
                        message: "Faltan datos obligatorios para actualizar la devolución"
                    });
                }
                const result = await devolucionesModel.actualizar(id, ventaId, equipoId, motivo, monto_reembolso, estado);
                if (result.affectedRows === 0) {
                    return reject({
                        data: null,
                        message: "No se encontró la devolución a actualizar"
                    });
                }
                return resolve({
                    data: { id, ventaId, equipoId, motivo, monto_reembolso, estado },
                    message: "Devolución actualizada exitosamente"
                });
            } catch (error) {
                return reject({
                    data: null,
                    message: "Error al actualizar la devolución"
                });
            }
        });
    }

    eliminar(id) {
        return new Promise(async (resolve, reject) => {
            try {
                const result = await devolucionesModel.eliminar(id);
                if (result.affectedRows === 0) {
                    return reject({
                        data: null,
                        message: "No se encontró la devolución a eliminar"
                    });
                }
                return resolve({
                    data: null,
                    message: "Devolución eliminada exitosamente"
                });
            } catch (error) {
                return reject({
                    data: null,
                    message: "Error al eliminar la devolución"
                });
            }
        });
    }
}

export default new DevolucionesController();