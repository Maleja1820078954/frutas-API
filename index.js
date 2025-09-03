import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json())//Permite recibir objetos JSON

// Conexión a MongoDB Atlas
mongoose.connect(process.env.MONGO_URL)
  .then(() => console.log("Conectado a MongoDB Atlas"))
  .catch(err => console.log("Error conectando a MongoDB:", err));
//Definir el modelo de Fruta
// const frutaSchema = new mongoose.Schema({
//     "nombre": {type: String, required: true},
//     "precio": {type: Number, required: true},
//     "estado": {type: Boolean, required: true}
// });
const frutaSchema = new mongoose.Schema({
    "nombre": {type: String, required: true},
    "precio": {type: Number, required: true},
    "estado": {type: Boolean, required: true}
});
const Fruta = mongoose.model("Fruta", frutaSchema);


// Mensaje de bienvenida
app.get("/", (req, res) => {
  res.send("Bienvenido a la API de Frutas 🍎🍌🍇");
});


// Métodos http
// Rutas CRUD - GET y POST
//--GET : Obtener todas las frutas
app.get("/frutas", async (req, res) => {
    const frutas = await Fruta.find();
    res.json(frutas);
});

//--POST : Crear una nueva fruta
app.post("/frutas", async (req, res) => {
    const nuevaFruta = new Fruta(req.body);
    await nuevaFruta.save();
    res.json(nuevaFruta);
});

// Rutas CRUD - PUT y DELETE
//--PUT : Actualizar una fruta por ID
app.put("/frutas/:id", async (req, res) => {
    const frutaActualizada = await Fruta.findByIdAndUpdate(req.params.id, req.body, {new: true});
    res.json(frutaActualizada);
});

//--DELETE : Eliminar una fruta por ID
app.delete("/frutas/:id", async (req, res) => {
    await Fruta.findByIdAndDelete(req.params.id);
    res.json({message: "Fruta eliminada"});
});


// Iniciar el servidor
app.listen(process.env.PORT || 3000, () => {
    console.log(`Servidor en ejecución http://localhost:${process.env.PORT}`);

});