
import request from "supertest"
import app from "../index.js"
test('check server health', async () => {
    const response = await request(app).get("/health")
    expect(response).toHaveProperty("status")
    expect(response.status).toBe(200)
    expect(JSON.parse(response.text)).toEqual({ status: true })
})