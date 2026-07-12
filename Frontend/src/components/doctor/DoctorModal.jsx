import React from "react";

function DoctorModal({
  doctor,
  setDoctor,
  saveDoctor,
  updateDoctor,
  isEdit,
}) {
  const handleChange = (e) => {
    setDoctor({
      ...doctor,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div
      className="modal fade"
      id="doctorModal"
      tabIndex="-1"
      aria-hidden="true"
    >
      <div className="modal-dialog modal-lg modal-dialog-centered">
        <div className="modal-content">

          <div className="modal-header bg-primary text-white">
            <h4 className="modal-title">
              <i className="bi bi-person-plus-fill me-2"></i>

              {isEdit ? "Update Doctor" : "Add Doctor"}
            </h4>

            <button
              className="btn-close btn-close-white"
              data-bs-dismiss="modal"
            ></button>
          </div>

          <div className="modal-body">

            <div className="row">

              <div className="col-md-6 mb-3">
                <label className="form-label">Doctor Name</label>
                <input
                  type="text"
                  className="form-control"
                  name="name"
                  value={doctor.name}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Specialization</label>
                <input
                  type="text"
                  className="form-control"
                  name="specialization"
                  value={doctor.specialization}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Qualification</label>
                <input
                  type="text"
                  className="form-control"
                  name="qualification"
                  value={doctor.qualification}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Experience</label>
                <input
                  type="number"
                  className="form-control"
                  name="experience"
                  value={doctor.experience}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Hospital</label>
                <input
                  type="text"
                  className="form-control"
                  name="hospital"
                  value={doctor.hospital}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Phone</label>
                <input
                  type="text"
                  className="form-control"
                  name="phone"
                  value={doctor.phone}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  className="form-control"
                  name="email"
                  value={doctor.email}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Address</label>
                <input
                  type="text"
                  className="form-control"
                  name="address"
                  value={doctor.address}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Consultation Fee</label>
                <input
                  type="number"
                  className="form-control"
                  name="consultationFee"
                  value={doctor.consultationFee}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Available Days</label>
                <input
                  type="text"
                  className="form-control"
                  name="availableDays"
                  placeholder="Monday, Tuesday"
                  value={doctor.availableDays}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-12 mb-3">
                <label className="form-label">Available Time</label>
                <input
                  type="text"
                  className="form-control"
                  name="availableTime"
                  placeholder="10 AM - 5 PM"
                  value={doctor.availableTime}
                  onChange={handleChange}
                />
              </div>

            </div>

          </div>

          <div className="modal-footer">

            <button
              className="btn btn-secondary"
              data-bs-dismiss="modal"
            >
              Close
            </button>

            {isEdit ? (
              <button
                className="btn btn-warning"
                onClick={updateDoctor}
              >
                <i className="bi bi-pencil-square me-2"></i>
                Update Doctor
              </button>
            ) : (
              <button
                className="btn btn-success"
                onClick={saveDoctor}
              >
                <i className="bi bi-plus-circle me-2"></i>
                Add Doctor
              </button>
            )}

          </div>

        </div>
      </div>
    </div>
  );
}

export default DoctorModal;