const express = require("express");
const Doctor = require("../models/doctor")

const router = express.Router();

// Get all doctors
router.get("/doctors", async (req, res) => {
  try {
    const doctors = await Doctor.find();

    res.status(200).json({
      success: true,
      count: doctors.length,
      data: doctors,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// Create Doctor
router.post("/doctors", async (req, res) => {
  try {
    const doctor = new Doctor(req.body);
    const savedDoctor = await doctor.save();

    res.status(201).json({
      message: "Doctor created successfully",
      data: savedDoctor,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// put

router.put("/doctors/:id", async (req, res) => {
  try {
    const updatedDoctor = await Doctor.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,         // Updated document return karega
        runValidators: true // Validation bhi chalegi
      }
    );

    if (!updatedDoctor) {
      return res.status(404).json({
        message: "Doctor not found"
      });
    }

    res.status(200).json({
      message: "Doctor updated successfully",
      data: updatedDoctor
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

//Delete

router.delete("/doctors/:id", async (req, res) => {
  try {
    const deletedDoctor = await Doctor.findByIdAndDelete(req.params.id);

    if (!deletedDoctor) {
      return res.status(404).json({
        message: "Doctor not found"
      });
    }

    res.status(200).json({
      message: "Doctor deleted successfully"
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

module.exports= router;
