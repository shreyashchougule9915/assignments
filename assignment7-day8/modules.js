const db = require('./db');

async function getAllModules() {
    const [rows] = await db.execute('SELECT * FROM modules');
    return rows;
}

async function getModuleById(moduleId) {
    const sql = 'SELECT * FROM modules WHERE id = ?';
    const [rows] = await db.execute(sql, [moduleId]);
    return rows[0] || null;
}

async function getModulesByCourse(courseId) {
    const sql = 'SELECT * FROM modules WHERE course_id = ?';
    const [rows] = await db.execute(sql, [courseId]);
    return rows;
}

async function createModule(courseId, moduleName, description, plannedHours) {
    const sql = `
        INSERT INTO modules (course_id, module_name, description, planned_hours)
        VALUES (?, ?, ?, ?)
    `;
    const [result] = await db.execute(sql, [courseId, moduleName, description, plannedHours]);
    return result.insertId;
}

async function updateModule(moduleId, moduleName, description, plannedHours) {
    const sql = `
        UPDATE modules
        SET module_name = ?, description = ?, planned_hours = ?
        WHERE id = ?
    `;
    const [result] = await db.execute(sql, [moduleName, description, plannedHours, moduleId]);
    return result.affectedRows;
}

async function updateModuleStatus(moduleId, status) {
    const sql = 'UPDATE modules SET status = ? WHERE id = ?';
    const [result] = await db.execute(sql, [status, moduleId]);
    return result.affectedRows;
}

async function deleteModule(moduleId) {
    const sql = 'DELETE FROM modules WHERE id = ?';
    const [result] = await db.execute(sql, [moduleId]);
    return result.affectedRows;
}

module.exports = {
    getAllModules,
    getModuleById,
    getModulesByCourse,
    createModule,
    updateModule,
    updateModuleStatus,
    deleteModule
};
