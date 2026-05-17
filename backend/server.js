const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();
console.log("Starting server...");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb+srv://vrinda:vrinda20@cluster0.ra0vqmc.mongodb.net/expenseDB?retryWrites=true&w=majority")
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log(err));

const expenseSchema = new mongoose.Schema({
    title: String,
    amount: Number
});

const Expense = mongoose.model("Expense", expenseSchema);

app.get("/", (req, res) => {
    res.send("API Running");
});

app.get("/expenses", async (req, res) => {
    const expenses = await Expense.find();
    res.json(expenses);
});

app.post("/expenses", async (req, res) => {
    const newExpense = new Expense(req.body);
    await newExpense.save();
    res.json(newExpense);
});

app.delete("/expenses/:id", async (req, res) => {
    await Expense.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});