require("dotenv").config();

const express = require("express");
const session = require("express-session");
const { engine } = require("express-handlebars");
const path = require("path");

// Database
require("./database/init");

// Middleware
const authMiddleware = require("./middlewares/authMiddleware");

// Routes
const authRoutes = require("./routes/authRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const categoryRoutes = require("./routes/categoryRoutes");
const itemRoutes = require("./routes/itemsRoutes");
const transactionRoutes = require("./routes/transactionRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

/* ===========================
   Handlebars
=========================== */

app.engine(
    "hbs",
    engine({
        extname: ".hbs",
        defaultLayout: "main",
        layoutsDir: path.join(__dirname, "views", "layouts"),
    })
);

app.set("view engine", "hbs");
app.set("views", path.join(__dirname, "views"));

/* ===========================
   Middleware
=========================== */

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(
    session({
        secret: process.env.SESSION_SECRET || "inventarisbarang",
        resave: false,
        saveUninitialized: false,
    })
);

/* ===========================
   Routes
=========================== */

// Login
app.use("/", authRoutes);

// Setelah Login
app.use("/dashboard", authMiddleware, dashboardRoutes);
app.use("/categories", authMiddleware, categoryRoutes);
app.use("/items", authMiddleware, itemRoutes);
app.use("/transactions", authMiddleware, transactionRoutes);

// Redirect halaman utama
app.get("/", (req, res) => {
    res.redirect("/login");
});

// 404
app.use((req, res) => {
    res.status(404).send("404 - Halaman tidak ditemukan");
});

/* ===========================
   Server
=========================== */

app.listen(PORT, () => {
   console.log('Server is running on http://localhost:3000');
});