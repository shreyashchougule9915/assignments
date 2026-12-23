const db = require('./db');
const {
    getAllUsers,
    getUserById,
    getUserByEmail,
    createUser,
    updateUser,
    updateUserStatus,
    deleteUser
} = require('./users');
const {
    getAllCourses,
    getCourseById,
    createCourse,
    updateCourse,
    updateCourseStatus,
    deleteCourse,
    getCoursesByStatus
} = require('./courses');
const {
    getAllModules,
    getModuleById,
    getModulesByCourse,
    createModule,
    updateModule,
    updateModuleStatus,
    deleteModule
} = require('./modules');

async function testUsers() {
    console.log('\n=== 1. USERS MANAGEMENT ===');

    const newUserId = await createUser(
        'Test User',
        'test.user@example.com',
        'test@123',
        '9876599999',
        'Guest Lecturer',
        'FACULTY'
    );
    console.log('createUser -> ID:', newUserId);

    const allUsers = await getAllUsers();
    console.log('getAllUsers -> count:', allUsers.length);
    console.log('getAllUsers', allUsers);

    const userById = await getUserById(newUserId);
    console.log('getUserById ->', userById);

    const userByEmail = await getUserByEmail('test.user@example.com');
    console.log('getUserByEmail ->', userByEmail ? userByEmail.name : null);

    const updatedRows = await updateUser(newUserId, 'Test User Updated', '9876588888', 'Assistant Trainer');
    console.log('updateUser -> affectedRows:', updatedRows);

    const statusRows = await updateUserStatus(newUserId, 'INACTIVE');
    console.log('updateUserStatus -> affectedRows:', statusRows);

    const deletedRows = await deleteUser(newUserId);
    console.log('deleteUser -> affectedRows:', deletedRows);
}

async function testCoursesAndModules() {
    console.log('\n=== 2. COURSES MANAGEMENT ===');

    const newCourseId = await createCourse(
        'Python for Data Science',
        'NumPy, Pandas, visualization, and machine learning basics',
        '2027-02-01',
        '2027-04-30',
        180
    );
    console.log('createCourse -> ID:', newCourseId);

    const allCourses = await getAllCourses();
    console.log('getAllCourses -> count:', allCourses.length);
    console.log('getAllCourses', allCourses);

    const courseById = await getCourseById(newCourseId);
    console.log('getCourseById ->', courseById);

    const updatedCourseRows = await updateCourse(
        newCourseId,
        'Python & Data Analytics',
        'Updated description: Python, SQL, Pandas, and dashboards',
        '2027-02-05',
        '2027-05-05',
        190
    );
    console.log('updateCourse -> affectedRows:', updatedCourseRows);

    const courseStatusRows = await updateCourseStatus(newCourseId, 'ACTIVE');
    console.log('updateCourseStatus -> affectedRows:', courseStatusRows);

    const activeCourses = await getCoursesByStatus('ACTIVE');
    console.log('getCoursesByStatus("ACTIVE") -> count:', activeCourses.length);

    console.log('\n=== 3. MODULES MANAGEMENT ===');

    const newModuleId = await createModule(
        newCourseId,
        'Pandas & Data Cleaning',
        'DataFrames, grouping, merging, and handling missing values',
        45
    );
    console.log('createModule -> ID:', newModuleId);

    const allModules = await getAllModules();
    console.log('getAllModules -> count:', allModules.length);
    console.log('getAllModules', allModules);

    const moduleById = await getModuleById(newModuleId);
    console.log('getModuleById ->', moduleById);

    const courseModules = await getModulesByCourse(newCourseId);
    console.log('getModulesByCourse -> count:', courseModules.length);

    const updatedModuleRows = await updateModule(
        newModuleId,
        'Pandas & Exploratory Analysis',
        'DataFrames, aggregation, pivoting, and EDA techniques',
        50
    );
    console.log('updateModule -> affectedRows:', updatedModuleRows);

    const moduleStatusRows = await updateModuleStatus(newModuleId, 'ONGOING');
    console.log('updateModuleStatus -> affectedRows:', moduleStatusRows);

    // Delete child module first so both delete calls return affectedRows: 1
    const deletedModuleRows = await deleteModule(newModuleId);
    console.log('deleteModule -> affectedRows:', deletedModuleRows);

    const deletedCourseRows = await deleteCourse(newCourseId);
    console.log('deleteCourse -> affectedRows:', deletedCourseRows);
}

async function main() {
    try {
        await testUsers();
        await testCoursesAndModules();
    } catch (err) {
        console.error('ERROR:', err.code || '', err.message);
        process.exitCode = 1;
    } finally {
        await db.end();
    }
}

main();
