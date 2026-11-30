import { pool } from "../db/connection.js";

class GarantiasModel {
    todos() {
        return new Promise(async (resolve, reject) => {
            try {
                const sql = 'SELECT * FROM `garantias`';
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
                const sql = 'SELECT * FROM `garantias` WHERE id = ?';
                const [rows] = await pool.query(sql, [id]);
                return resolve(rows[0] || null);
            } catch (err) {
                console.error(err);
                return reject(err);
            }
        });
    }

    crear(ventaId, equipoId, meses_cobertura, fecha_vencimiento, estado, observaciones) {
        return new Promise(async (resolve, reject) => {
            try {
                const sql = 'INSERT INTO `garantias` (ventaId, equipoId, meses_cobertura, fecha_vencimiento, estado, observaciones) VALUES (?, ?, ?, ?, ?, ?)';
                const [result] = await pool.query(sql, [ventaId, equipoId, meses_cobertura || 12, fecha_vencimiento, estado || 'activa', observaciones || null]);
                return resolve(result);
            } catch (err) {
                console.error(err);
                return reject(err);
            }
        });
    }

    actualizar(id, ventaId, equipoId, meses_cobertura, fecha_vencimiento, estado, observaciones) {
        return new Promise(async (resolve, reject) => {
            try {
                const sql = 'UPDATE `garantias` SET ventaId = ?, equipoId = ?, meses_cobertura = ?, fecha_vencimiento = ?, estado = ?, observaciones = ? WHERE id = ?';
                const [result] = await pool.query(sql, [ventaId, equipoId, meses_cobertura, fecha_vencimiento, estado, observaciones || null, id]);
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
                const sql = 'DELETE FROM `garantias` WHERE id = ?';
                const [result] = await pool.query(sql, [id]);
                return resolve(result);
            } catch (err) {
                console.error(err);
                return reject(err);
            }
        });
    }
}

export default new GarantiasModel();