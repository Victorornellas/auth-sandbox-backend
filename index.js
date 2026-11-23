require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const authRoutes = require("./routes/auth");
const cors = require("cors");
const app = express();
app.use(cors());
app.use(express.json());
app.use("/auth", authRoutes);
mongoose.connect(process.env.MONGODB_URI).then(() =>{
    console.log("Conectado ao MongoDB");
}).catch((err) => {
    console.error("Erro ao conectar ao MongoDB", err);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});
