import React from "react";

function DoctorTable({ doctors, onEdit, onDelete }) {
  return (
    <div className="container-fluid">

      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="fw-bold text-primary">
          <i className="bi bi-hospital me-2"></i>
          Doctor List
        </h3>

        <span className="badge bg-success fs-6">
          Total Doctors : {doctors.length}
        </span>
      </div>

      <div className="row">

        {doctors.length > 0 ? (
          doctors.map((doctor) => (
            <div className="col-lg-4 col-md-6 mb-4" key={doctor._id}>

              <div
                className="card shadow border-0 h-100"
                style={{ borderRadius: "15px" }}
              >
                <div className="card-body">

                  <div className="text-center">

                    <img
                      src="https://cdn-icons-png.flaticon.com/512/387/387561.png"
                      alt="doctor"
                      width="100"
                      className="mb-3"
                    />

                    <h4 className="fw-bold">{doctor.name}</h4>

                    <span className="badge bg-primary mb-3">
                      {doctor.specialization}
                    </span>

                  </div>

                  <hr />

                  <p>
                    <i className="bi bi-mortarboard-fill text-primary"></i>{" "}
                    <strong>Qualification:</strong> {doctor.qualification}
                  </p>

                  <p>
                    <i className="bi bi-briefcase-fill text-success"></i>{" "}
                    <strong>Experience:</strong> {doctor.experience} Years
                  </p>

                  <p>
                    <i className="bi bi-building text-danger"></i>{" "}
                    <strong>Hospital:</strong> {doctor.hospital}
                  </p>

                  <p>
                    <i className="bi bi-telephone-fill text-info"></i>{" "}
                    <strong>Phone:</strong> {doctor.phone}
                  </p>

                  <p>
                    <i className="bi bi-currency-rupee text-success"></i>{" "}
                    <strong>Fee:</strong> ₹{doctor.consultationFee}
                  </p>

                  <p>
                    <i className="bi bi-clock-fill text-warning"></i>{" "}
                    <strong>Time:</strong> {doctor.availableTime}
                  </p>

                </div>

                <div className="card-footer bg-white border-0">

                  <div className="d-flex justify-content-center gap-2">

                    <button
                      className="btn btn-info"
                      title="View"
                    >
                      <i className="bi bi-eye-fill"></i>
                    </button>

                    <button
                      className="btn btn-warning"
                      title="Edit"
                      onClick={() => onEdit(doctor)}
                    >
                      <i className="bi bi-pencil-square"></i>
                    </button>

                    <button
                      className="btn btn-danger"
                      title="Delete"
                      onClick={() => onDelete(doctor._id)}
                    >
                      <i className="bi bi-trash-fill"></i>
                    </button>

                  </div>

                </div>

              </div>

            </div>
          ))
        ) : (
          <div className="text-center mt-5">
            <h4 className="text-danger">No Doctors Found</h4>
          </div>
        )}

      </div>
    </div>
  );
}

export default DoctorTable;