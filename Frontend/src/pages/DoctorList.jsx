import React, { useEffect, useState } from "react";
import DoctorModal from "../components/doctor/DoctorModal";
import DoctorTable from "../components/doctor/DoctorTable";

import {
  getDoctors,
  addDoctor,
  updateDoctor,
  deleteDoctor,
} from "../services/doctorService";

function DoctorList() {
  const [doctors, setDoctors] = useState([]);

  const [doctor, setDoctor] = useState({
    name: "",
    specialization: "",
    qualification: "",
    experience: "",
    phone: "",
    email: "",
    hospital: "",
    address: "",
    consultationFee: "",
    availableDays: "",
    availableTime: "",
  });

  const [isEdit, setIsEdit] = useState(false);

  useEffect(() => {
    loadDoctors();
  }, []);

  // Load Doctors
  const loadDoctors = async () => {
    try {
      const res = await getDoctors();
      setDoctors(res.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  // Add Modal
  const openAddModal = () => {
    setIsEdit(false);

    setDoctor({
      name: "",
      specialization: "",
      qualification: "",
      experience: "",
      phone: "",
      email: "",
      hospital: "",
      address: "",
      consultationFee: "",
      availableDays: "",
      availableTime: "",
    });
  };

  // Edit Modal
  const openEditModal = (item) => {
    setIsEdit(true);

    setDoctor({
      ...item,
      availableDays: item.availableDays?.join(", "),
    });
  };

  // Save Doctor
  const saveDoctor = async () => {
    try {
      await addDoctor({
        ...doctor,
        availableDays: doctor.availableDays
          .split(",")
          .map((d) => d.trim()),
      });

      alert("Doctor Added Successfully");

      loadDoctors();

      document.getElementById("closeModal").click();
    } catch (error) {
      console.log(error);
    }
  };

  // Update Doctor
  const updateDoctorData = async () => {
    try {
      await updateDoctor(doctor._id, {
        ...doctor,
        availableDays: doctor.availableDays
          .split(",")
          .map((d) => d.trim()),
      });

      alert("Doctor Updated Successfully");

      loadDoctors();

      document.getElementById("closeModal").click();
    } catch (error) {
      console.log(error);
    }
  };

  // Delete Doctor
  const removeDoctor = async (id) => {
    if (!window.confirm("Delete this doctor?")) return;

    try {
      await deleteDoctor(id);

      alert("Doctor Deleted Successfully");

      loadDoctors();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="container-fluid mt-4">

      <div className="d-flex justify-content-between align-items-center mb-3">

        <h2>Doctor Management</h2>

        <button
          className="btn btn-primary"
          data-bs-toggle="modal"
          data-bs-target="#doctorModal"
          onClick={openAddModal}
        >
          <i className="bi bi-plus-circle me-2"></i>
          Add Doctor
        </button>

      </div>

      <DoctorTable
        doctors={doctors}
        onEdit={openEditModal}
        onDelete={removeDoctor}
      />

      <DoctorModal
        doctor={doctor}
        setDoctor={setDoctor}
        saveDoctor={saveDoctor}
        updateDoctor={updateDoctorData}
        isEdit={isEdit}
      />

    </div>
  );
}

export default DoctorList;