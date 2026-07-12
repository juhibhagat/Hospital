import React from "react";

function Footer() {
  return (
    <footer className="bg-dark text-white mt-5 pt-4 pb-3">
      <div className="container">

        <div className="row">

          <div className="col-md-4">
            <h4>🩺 DoctorCare</h4>
            <p>
              Providing trusted healthcare with experienced doctors.
            </p>
          </div>

          <div className="col-md-4">
            <h5>Quick Links</h5>

            <ul className="list-unstyled">
              <li>Home</li>
              <li>Doctors</li>
              <li>Appointments</li>
              <li>Contact</li>
            </ul>
          </div>

          <div className="col-md-4">
            <h5>Contact</h5>

            <p>📍 Hyderabad</p>

            <p>📞 +91 9876543210</p>

            <p>✉ doctorcare@gmail.com</p>
          </div>

        </div>

        <hr />

        <p className="text-center mb-0">
          © 2026 DoctorCare. All Rights Reserved.
        </p>

      </div>
    </footer>
  );
}

export default Footer;
