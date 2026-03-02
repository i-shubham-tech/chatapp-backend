import { pool } from "../lib/jd.js";


export async function AddUser(username, email, password) {
    try {
        const [result] = await pool.execute(
            "insert into user(username, email, password) values(?,?,?)",
            [username, email, password]
        );
        return result.insertId;
    } catch (error) {
        const Error = new Error("DATABASE ERROR! Inserting User")
        Error.status = 500;
        throw Error;
    }

}
export async function getAllUsersExceptByID(id) {
    try {
        const [rows] = await pool.query("SELECT id,username,email,picture FROM user where id!=?", [id]);
        return rows;
    } catch (error) {
        console.log("DATABASE ERROR! ", error)

    }

}

export const getUserById = async (id) => {

    try {
        const [result] = await pool.execute("SELECT id,username,email,picture,created_at FROM user where id=?", [id]);
        return result.length > 0 ? result[0] : null;
    } catch (error) {
        console.log("DATABASE ERROR! Getting User By ID")

    }
}



export async function updateUser(id, username, email, password) {
    try {
        await pool.query(
            "update user set username=?,email=?,password=? where id=?",
            [username, email, password, id]
        );

    } catch (error) {
        console.log("DATABASE ERROR! ", error)
    }
    return getUserById(id);
}

export async function updateUserProfile(id, picture) {
    try {
        const [result] = await pool.execute(
            "update user set picture=? where id=?",
            [picture, id]
        );
        return result.affectedRows > 0;
    } catch (error) {
        console.log("DATABASE ERROR! Updating User Profile")
    }
    return getUserById(id);
}

export const findEmail = async (email) => {

    try {
        const [result] = await pool.execute("SELECT * FROM user where email=?", [email]);
        return result.length > 0;

    } catch (error) {
       console.log("DATABASE ERROR! Finding Email",error)
    }
}

export const getUserByEmail = async (email) => {
    try {
        const [result] = await pool.query("SELECT * FROM user where email=?", [email])
        return result.length > 0 ? result[0] : null;

    } catch (error) {
        console.log("DATABASE ERROR! ", error)
    }




}




