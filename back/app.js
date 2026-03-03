import express from "express";
import router from "./src/routes/product.route.js";
import cors from "cors";

const app = express();

app.use(cors());

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hola");
});

app.use("/products", router);

export default app;