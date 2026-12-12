import express from "express"
import marcaRoutes from "./routes/marcaRoutes.js";
const app = express();
const PORT = 3000;
app.use(express.json());

app.use("", marcaRoutes);

app.listen(PORT, () => {
    console.log(`Aplicacão rodando na porta ${PORT}`);
});

