import { pool } from "../lib/jd.js"

export const getMessage = async (senderID, recevicerID) => {

    try {

        const [rows] = await pool.query("SELECT * FROM chatapp.message where sender_id=? and receiver_id=? or sender_id=? and receiver_id=? order by sent_at asc ",
            [senderID, recevicerID, recevicerID, senderID])
        return rows;

    } catch (error) {
        console.log("ERROR IN MESSAGE MODEL DB", error)

    }

}

export const setMessage = async (senderID, recevicerID, textMessage, imageMessage) => {

    try {

        const [result] = await pool.execute("insert into message (sender_id,receiver_id,message_text,message_img) values(?,?,?,?)",
            [senderID, recevicerID, textMessage, imageMessage])
        return result.insertId

    } catch (error) {
        console.log(error)
        console.log("ERROR IN MESSAGE MODEL DB")

    }

}

export const getMessageById = async (messageId) => {
    try {
        const [result] = await pool.execute("SELECT * FROM chatapp.message where id=?",
            [messageId])
        return result[0]

    } catch (error) {
        console.log(error)
        console.log("ERROR IN MESSAGE MODEL DB")
    }
}

