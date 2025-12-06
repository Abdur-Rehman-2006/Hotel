import { useState } from "react";
import { Calendar3 } from "react-bootstrap-icons";
import "./BookingCalendar.css";
export default function RoomBooking() {
  const [arrival, setArrival] = useState("");
  const [departure, setDeparture] = useState("");

  return (
    <div
      className="booking-wrapper d-flex justify-content-center align-items-center"
    >
      <div className="booking-box p-4">
        <h1 className="text-center title">BOOK A ROOM ONLINE</h1>

        {/* Arrival */}
        <div className="mb-4">
          <label className="label">Arrival</label>
          <div className="input-wrapper">
            <input
              type="date"
              className="form-control custom-input"
              value={arrival}
              onChange={(e) => setArrival(e.target.value)}
            />
            <Calendar3 className="icon" />
          </div>
        </div>

        {/* Departure */}
        <div className="mb-4">
          <label className="label">Departure</label>
          <div className="input-wrapper">
            <input
              type="date"
              className="form-control custom-input"
              value={departure}
              onChange={(e) => setDeparture(e.target.value)}
            />
            <Calendar3 className="icon" />
          </div>
        </div>

        <button className="btn btn-danger w-100 book-btn">
          Book Now
        </button>
      </div>
    </div>
  );
}
