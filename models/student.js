const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Name is required"],
    },
    course: {
        type: String,
        required: [true, "Course is required"],
    },
    age: {
        type: Number,
        default: 18,
    },
    city: {
        type: String,
        default: "Unknown",
    },
});

module.exports = mongoose.model("Student", studentSchema);
