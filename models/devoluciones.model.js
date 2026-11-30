import { pool } from "../db/connection.js";

class DevolucionesModel {
    todos() {
        return new Promise(async (resolve, reject) => {
            try {
                const sql = 'SELECT * FROM `devoluciones`';
                const [rows] = await pool.query(sql);
                return resolve(rows);
            } catch (err) {
                console.error(err);
                return reject(err);
            }
        });
    }

    uno(id) {
        return new Promise(async (resolve, reject) => {
            try {
                const sql = 'SELECT * FROM `devoluciones` WHERE id = ?';
                const [rows] = await pool.query(sql, [id]);
                return resolve(rows[0] || null);
            } catch (err) {
                console.error(err);
                return reject(err);
            }
        });
    }

    crear(ventaId, equipoId, motivo, monto_reembolso, estado) {
        return new Promise(async (resolve, reject) => {
            try {
                const sql = 'INSERT INTO `devoluciones` (ventaId, equipoId, motivo, monto_reembolso, estado) VALUES (?, ?, ?, ?, ?)';
                const [result] = await pool.query(sql, [ventaId, equipoId, motivo, monto_reembolso, estado || 'pendiente']);
                return resolve(result);
            } catch (err) {
                console.error(err);
                return reject(err);
            }
        });
    }

    actualizar(id, ventaId, equipoId, motivo, monto_reembolso, estado) {
        return new Promise(async (resolve, reject) => {
            try {
                const sql = 'UPDATE `devoluciones` SET ventaId = ?, equipoId = ?, motivo = ?, monto_reembolso = ?, estado = ? WHERE id = ?';
                const [result] = await pool.query(sql, [ventaId, equipoId, motivo, monto_reembolso, estado, id]);
                return resolve(result);
            } catch (err) {
                console.error(err);
                return reject(err);
            }
        });
    }

    eliminar(id) {
        return new Promise(async (resolve, reject) => {
            try {
                const sql = 'DELETE FROM `devoluciones` WHERE id = ?';
                const [result] = await pool.query(sql, [id]);
                return resolve(result);
            } catch (err) {
                console.error(err);
                return reject(err);
            }
        });
    }
}

export default new DevolucionesModel();