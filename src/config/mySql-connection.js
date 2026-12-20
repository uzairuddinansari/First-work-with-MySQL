const mysql = require("mysql2/promise");

const pool = mysql.createPool({
    host:"localhost",
    user:"root",
    password:"your Password if you use WorkBench" || "", // and XAMPP me khali string hote hen "",
    database:"myshop",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
})

// Database connection test
const connectDB = async () => {
    try {
        const connection = await pool.getConnection();

        console.log("MySQL Database Connected Successfully!");

        connection.release();
    } catch (error) {
        console.error("MySQL Connection Failed:", error.message);
        process.exit(1);
    }
};

module.exports = {
    pool,
    connectDB
};