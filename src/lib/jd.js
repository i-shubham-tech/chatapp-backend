import mysql from "mysql2/promise"
import dotenv from "dotenv"
dotenv.config();


const pool = mysql.createPool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DASBASENAME,
    multipleStatements: true,
    connectionLimit: process.env.DB_CONECTIONLIMIT,
    ssl: {
        rejectUnauthorized: false
    }


})

async function connectDB() {
    try {
        await pool.getConnection()
        console.log("Database connected successfully")
        pool.releaseConnection()

    } catch (error) {
        console.log("failed to connect database")
        console.log(error)
        process.exit(1)
    }


}
export { pool, connectDB };
