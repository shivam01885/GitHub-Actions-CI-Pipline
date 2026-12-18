
const request = require("supertest");
const app = require("../index");

describe("Node.js API Tests", () => {

    test("GET / should return success", async () => {
        const response = await request(app).get("/");

        expect(response.statusCode).toBe(200);
        expect(response.body.status).toBe("Success");
    });

    test("GET /health should return healthy", async () => {
        const response = await request(app).get("/health");

        expect(response.statusCode).toBe(200);
        expect(response.body.status).toBe("healthy");
    });

});
