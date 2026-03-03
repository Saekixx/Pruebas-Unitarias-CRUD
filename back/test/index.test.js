import app from "./../app.js";
import request from "supertest";

describe("GET /products", ()=>{

    test("Deberia responder con status 200", async ()=>{
        const response = await request(app).get("/products").send()
        expect(response.statusCode).toBe(200);
    });
})

describe("GET /products/:id", () => {
    test("Deberia responder con status 200", async () => {
        const response = await request(app).get("/products/1").send();
        expect(response.status).toBe(200);
    });
});

describe("POST /products", () => {
    test("Deberia responder con status 201", async () => {
        let habCorrecto = {
            name: "Producto de prueba",
            description: "Descripción del producto de prueba",
            stock: 10
        }

        let habIncorrecto = {
            name: "Producto de prueba",
            description: "Descripción del producto de prueba"
        }

        let habStockNegativo = {
            name: "Producto de prueba",
            description: "Descripción del producto de prueba",
            stock: -5
        }

        const response = await request(app).post("/products").send(habCorrecto);
        expect(response.status).toBe(201);

        const responseFaltanDatos = await request(app).post("/products").send(habIncorrecto);
        expect(responseFaltanDatos.status).toBe(400);

        const responseStockNegativo = await request(app).post("/products").send(habStockNegativo);
        expect(responseStockNegativo.status).toBe(400);
    });
})

describe("PUT /products/:id", () => {
    const hadUpdateCorrecto = {
        name: "Producto actualizado",
        description: "Descripción actualizada",
        stock: 20
    }

    const hadUpdateFaltanDatos = {
        name: "Producto actualizado",
        description: "Descripción actualizada"
    }

    const hadUpdateStockNegativo = {
        name: "Producto actualizado",
        description: "Descripción actualizada",
        stock: -10
    }
    
    test("Deberia responder con status 200", async () => {
        const response = await request(app).put("/products/3").send(hadUpdateCorrecto);
        expect(response.status).toBe(200);
    });

    test("Deberia responder con status 400 si faltan datos", async () => {
        const response = await request(app).put("/products/3").send(hadUpdateFaltanDatos);
        expect(response.status).toBe(400);
    });

    test("Deberia responder con status 400 si el stock es negativo", async () => {
        const response = await request(app).put("/products/3").send(hadUpdateStockNegativo);
        expect(response.status).toBe(400);
    });
})

describe("DELETE /products/:id", () => {
    test("Deberia responder con status 200", async () => {
        const response = await request(app).delete("/products/3").send();
        expect(response.status).toBe(200);
    });
})