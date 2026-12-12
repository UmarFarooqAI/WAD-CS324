import express from "express";
import "dotenv/config";
import mongoose from "mongoose";
import path from "path";
import ejs from "ejs";

const PORT = 3000;
const app = express();

// 1. Schema + Model
const todoSchema = new mongoose.Schema({
    title: { type: String, required: true, trim: true },
    description: { type: String, default: "", trim: true },
});
const Todo = mongoose.model("Todo", todoSchema);

// 2. Middlewares
app.engine("ejs", ejs.__express);
app.set("view engine", "ejs");
app.set("views", path.join(process.cwd(), "views"));
app.use(express.static(path.join(process.cwd(), "public")));
app.use(express.json());

// 3. Database connection with caching (critical for Vercel)
let isConnected = false;

async function connectDB() {
    if (isConnected) return;
    try {
        await mongoose.connect(process.env.MONGO_URI);
        isConnected = true;
        console.log("Connected to MongoDB");
    } catch (err) {
        console.error("MongoDB connection failed:", err.message);
        throw err;
    }
}

// 4. Routes
// Show all todos
app.get("/", async (req, res) => {
    try {
        await connectDB();
        const todos = await Todo.find();
        res.render("index", { todos });
    } catch (err) {
        console.error("GET / error:", err.message);
        res.status(500).json({ error: "Failed to load todos" });
    }
});

// CREATE
app.post("/todos", async (req, res) => {
    try {
        await connectDB();
        const { title, description } = req.body;
        await Todo.create({ title, description });
        res.json("todo created");
    } catch (err) {
        console.error("POST /todos error:", err.message);
        res.status(500).json({ error: "Failed to create todo" });
    }
});

// UPDATE
app.put("/todos/:id", async (req, res) => {
    try {
        await connectDB();
        const { title, description } = req.body;
        await Todo.findByIdAndUpdate(req.params.id, { title, description });
        res.json("todo updated");
    } catch (err) {
        console.error("PUT /todos error:", err.message);
        res.status(500).json({ error: "Failed to update todo" });
    }
});

// DELETE
app.delete("/todos/:id", async (req, res) => {
    try {
        await connectDB();
        await Todo.findByIdAndDelete(req.params.id);
        res.json("todo deleted");
    } catch (err) {
        console.error("DELETE /todos error:", err.message);
        res.status(500).json({ error: "Failed to delete todo" });
    }
});

// 5. Start server (locally only; Vercel runs the app itself)
if (!process.env.VERCEL) {
    app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
}

export default app;
