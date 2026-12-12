import express from "express";
import "dotenv/config";
import mongoose from "mongoose";

const PORT = 3000;
const app = express();

// 1. Schema + Model
const todoSchema = new mongoose.Schema({
    title: { type: String, required: true, trim: true },
    description: { type: String, default: "", trim: true },
});
const Todo = mongoose.model("Todo", todoSchema);

// 2. Middlewares
app.set("view engine", "ejs");
app.use(express.static("public"));
app.use(express.json()); // lets us read JSON sent from the browser

// 3. Connect to MongoDB Atlas
await mongoose.connect(process.env.MONGO_URI);
console.log("Connected to MongoDB");

// 4. Routes
// Show all todos
app.get("/", async (req, res) => {
    const todos = await Todo.find();
    res.render("index", { todos });
});

// CREATE
app.post("/todos", async (req, res) => {
    const { title, description } = req.body;
    await Todo.create({ title, description });
    res.json("todo created");
});

// UPDATE
app.put("/todos/:id", async (req, res) => {
    const { title, description } = req.body;
    await Todo.findByIdAndUpdate(req.params.id, { title, description });
    res.json("todo updated");
});

// DELETE
app.delete("/todos/:id", async (req, res) => {
    await Todo.findByIdAndDelete(req.params.id);
    res.json("todo deleted");
});

// 5. Start server (locally only; Vercel runs the app itself)
if (!process.env.VERCEL) {
    app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
}

export default app;

/*
****** Live Lab Code with sir/TA************
import express from "express";
import dotenv from "donenv/config";
import mongoose from "mongoose";
const PORT = 3000;
const app = express();

const todoSchema = new mongoose.Schema({
    tilte: {
        type: String,
        required: true,
        trim: true
},
    description: {
        type: String,
        default: "",
        trim: true
    },
})
const todo = mongoose.model("todo", todoSchema);

app.set("view engine", "ejs");
app.use(express.static("public"));
app.get("/", async (req, res) => {
    const todo = {

    }
    await Todo.create(todo);
    res.json("todo created");
})


const todos = [
    {
        _id: 1,
        title: "some todo",
        description: "some description"
    },
    {
        _id: 2,
        title: "some todo",
        description: "some description"
    },
    {
        _id: 3,
        title: "some todo",
        description: "some description"
    }
];
//todos.forEach();
app.get("/", (req, res) => {
    res.render("index");
});

app.get("/", (req, res) => {
    res.send("<h1>Hello world</h1>");
});

app.get("/users", (req, res) => {
    res.json("Users");
});

function connectToDatabase() {
    mongoose.connect(process.env.MONGO_URI);
}
app.listen(PORT, ()=> console.log('server is running '), );
*/