require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const movieRoutes = require("./routes/movie.routes");
const cinemaRoutes = require("./routes/cinema.routes");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

//Rutas
app.get("/", (req, res) => {
    res.json({ ok:true, message: "API Proyecto 5 NoSQL funcionando" });
});

app.use("/movies", movieRoutes);
app.use("/cinemas", cinemaRoutes);

//Error 404
app.use((req, res) => {
    res.status(404).json({ message: "Route not found" });
});

const PORT = process.env.PORT || 3000;

//Conexión previa a DB
connectDB().then(() => {
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
});