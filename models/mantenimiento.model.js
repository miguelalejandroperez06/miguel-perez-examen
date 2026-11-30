import { pool } from "../db/connection.js";

class MantenimientosModel {
    todos() {
        return new Promise(async (resolve, reject) => {
            try {
                const sql = 'SELECT * FROM `mantenimientos`';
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
                const sql = 'SELECT * FROM `mantenimientos` WHERE id = ?';
                const [rows] = await pool.query(sql, [id]);
                return resolve(rows[0] || null);
            } catch (err) {
                console.error(err);
                return reject(err);
            }
        });
    }

    crear(equipoId, clienteId, descripcion, costo, estado) {
        return new Promise(async (resolve, reject) => {
            try {
                const sql = 'INSERT INTO `mantenimientos` (equipoId, clienteId, descripcion, costo, estado) VALUES (?, ?, ?, ?, ?)';
                const [result] = await pool.query(sql, [equipoId, clienteId, descripcion, costo || 0, estado || 'pendiente']);
                return resolve(result);
            } catch (err) {
                console.error(err);
                return reject(err);
            }
        });
    }

    actualizar(id, equipoId, clienteId, descripcion, costo, estado) {
        return new Promise(async (resolve, reject) => {
            try {
                const sql = 'UPDATE `mantenimientos` SET equipoId = ?, clienteId = ?, descripcion = ?, costo = ?, estado = ? WHERE id = ?';
                const [result] = await pool.query(sql, [equipoId, clienteId, descripcion, costo, estado, id]);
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
                const sql = 'DELETE FROM `mantenimientos` WHERE id = ?';
                const [result] = await pool.query(sql, [id]);
                return resolve(result);
            } catch (err) {
                console.error(err);
                return reject(err);
            }
        });
    }
}

export default new MantenimientosModel();