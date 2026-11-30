import mantenimientosModel from '../models/mantenimientos.model.js';

class MantenimientosController {
    mostrarTodos() {
        return new Promise(async (resolve, reject) => {
            try {
                const mantenimientos = await mantenimientosModel.todos();
                return resolve({
                    data: mantenimientos,
                    message: "Mantenimientos obtenidos exitosamente"
                });
            } catch (error) {
                return reject({
                    data: null,
                    message: "Error al obtener los mantenimientos"
                });
            }
        });
    }

    mostrarUno(id) {
        return new Promise(async (resolve, reject) => {
            try {
                const mantenimiento = await mantenimientosModel.uno(id);
                if (!mantenimiento) {
                    return reject({
                        data: null,
                        message: "Mantenimiento no encontrado"
                    });
                }
                return resolve({
                    data: mantenimiento,
                    message: "Mantenimiento encontrado"
                });
            } catch (error) {
                return reject({
                    data: null,
                    message: "Error al buscar el mantenimiento"
                });
            }
        });
    }

    crear(equipoId, clienteId, descripcion, costo, estado) {
        return new Promise(async (resolve, reject) => {
            try {
                if (!equipoId || !clienteId || !descripcion) {
                    return reject({
                        data: null,
                        message: "Faltan datos obligatorios del mantenimiento"
                    });
                }
                const result = await mantenimientosModel.crear(equipoId, clienteId, descripcion, costo, estado);
                return resolve({
                    data: { id: result.insertId, equipoId, clienteId, descripcion, costo: costo || 0, estado: estado || 'pendiente' },
                    message: "Mantenimiento registrado exitosamente"
                });
            } catch (error) {
                return reject({
                    data: null,
                    message: "Error al registrar el mantenimiento"
                });
            }
        });
    }

    editar(id, equipoId, clienteId, descripcion, costo, estado) {
        return new Promise(async (resolve, reject) => {
            try {
                if (!equipoId || !clienteId || !descripcion || costo === undefined || !estado) {
                    return reject({
                        data: null,
                        message: "Faltan datos obligatorios para actualizar el mantenimiento"
                    });
                }
                const result = await mantenimientosModel.actualizar(id, equipoId, clienteId, descripcion, costo, estado);
                if (result.affectedRows === 0) {
                    return reject({
                        data: null,
                        message: "No se encontró el mantenimiento a actualizar"
                    });
                }
                return resolve({
                    data: { id, equipoId, clienteId, descripcion, costo, estado },
                    message: "Mantenimiento actualizado exitosamente"
                });
            } catch (error) {
                return reject({
                    data: null,
                    message: "Error al actualizar el mantenimiento"
                });
            }
        });
    }

    eliminar(id) {
        return new Promise(async (resolve, reject) => {
            try {
                const result = await mantenimientosModel.eliminar(id);
                if (result.affectedRows === 0) {
                    return reject({
                        data: null,
                        message: "No se encontró el mantenimiento a eliminar"
                    });
                }
                return resolve({
                    data: null,
                    message: "Mantenimiento eliminado exitosamente"
                });
            } catch (error) {
                return reject({
                    data: null,
                    message: "Error al eliminar el mantenimiento"
                });
            }
        });
    }
}

export default new MantenimientosController();