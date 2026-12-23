const db = require('./db');

// Exclude password from general read queries
const USER_COLUMNS = 'id, name, email, phone, designation, role, status, created_at, updated_at';

async function getAllUsers() {
    const [rows] = await db.execute(`SELECT ${USER_COLUMNS} FROM users`);
    return rows;
}

async function getUserById(userId) {
    const sql = `SELECT ${USER_COLUMNS} FROM users WHERE id = ?`;
    const [rows] = await db.execute(sql, [userId]);
    return rows[0] || null;
}

async function getUserByEmail(email) {
    const sql = `SELECT ${USER_COLUMNS} FROM users WHERE email = ?`;
    const [rows] = await db.execute(sql, [email]);
    return rows[0] || null;
}

async function createUser(name, email, password, phone, designation, role) {
    const sql = `
        INSERT INTO users (name, email, password, phone, designation, role)
        VALUES (?, ?, ?, ?, ?, ?)
    `;
    const [result] = await db.execute(sql, [name, email, password, phone, designation, role]);
    return result.insertId;
}

async function updateUser(userId, name, phone, designation) {
    const sql = `
        UPDATE users
        SET name = ?, phone = ?, designation = ?
        WHERE id = ?
    `;
    const [result] = await db.execute(sql, [name, phone, designation, userId]);
    return result.affectedRows;
}

async function updateUserStatus(userId, status) {
    const sql = 'UPDATE users SET status = ? WHERE id = ?';
    const [result] = await db.execute(sql, [status, userId]);
    return result.affectedRows;
}

async function deleteUser(userId) {
    const sql = 'DELETE FROM users WHERE id = ?';
    const [result] = await db.execute(sql, [userId]);
    return result.affectedRows;
}

module.exports = {
    getAllUsers,
    getUserById,
    getUserByEmail,
    createUser,
    updateUser,
    updateUserStatus,
    deleteUser
};
