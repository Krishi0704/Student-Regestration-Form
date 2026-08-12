const express = require("express");
const mongoose = require("mongoose");

const app = express();

// Read form data
app.use(express.urlencoded({ extended: true }));

// Serve HTML, CSS, JS files

app.use(express.static(__dirname));

app.get("/", (req, res) => {
    res.sendFile(__dirname + "/index.html");
});

// Connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/studentDB")
.then(() => console.log("Database Connected"))
.catch(err => console.log(err));

// Create student schema
const studentSchema = new mongoose.Schema({
    name: String,
    email: String,
    address: String,
    contact: String,
    gender: String,
    course: String
});

// Create model
const Student = mongoose.model("Student", studentSchema);

// Save form data
// Save form data
app.post("/register", async (req, res) => {

    try {

        console.log("Received Data:", req.body);

        const student = new Student(req.body);

        await student.save();

        console.log("Student Saved Successfully");

        res.send("Your form successfully submitted.");

    } catch (error) {

        console.log("Error:", error);

        res.status(500).send("Error saving data");

    }

});
// Start server
app.listen(3000, () => {
    console.log("Server Started");
});