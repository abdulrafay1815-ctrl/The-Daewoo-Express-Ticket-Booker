import React, { useState } from 'react';

export default function DaewooBooking() {
  // 1. State setup
  const [ticket, setTicket] = useState({
    name: "",
    destination: "Lahore",
    isVipMeal: false
  });

  // 2. Handle Change function
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setTicket({
      ...ticket,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  return (
    <div className="container mt-5">
      <div className="row">
        {/* Form Section */}
        <div className="col-md-6">
          <div className="card p-4 shadow">
            <h3>Bus Booking Form</h3>
            <input 
               name="name"
               className="form-control mb-3" 
               placeholder="Passenger Name" 
               onChange={handleChange} 
               value={ticket.name}
            />
            <select name="destination" className="form-select mb-3" onChange={handleChange} value={ticket.destination}>
              <option value="Lahore">Lahore</option>
              <option value="Karachi">Karachi</option>
              <option value="Islamabad">Islamabad</option>
            </select>
            <div className="form-check mb-3">
              <input name="isVipMeal" type="checkbox" className="form-check-input" onChange={handleChange} checked={ticket.isVipMeal} />
              <label className="form-check-label">Need VIP Meal?</label>
            </div>
            
            {/* Button Disabled Logic */}
            <button className="btn btn-primary w-100" disabled={!ticket.name}>
              Confirm Booking
            </button>
          </div>
        </div>

        {/* Live Preview Ticket Section */}
        <div className="col-md-6">
          <div className="card border-dashed p-3 bg-light ticket-design">
             <h4 className="text-center border-bottom pb-2">DAEWOO EXPRESS</h4>
             <p><strong>Passenger:</strong> {ticket.name || "________"}</p>
             <p><strong>Route:</strong> {ticket.destination}</p>
             <p><strong>Meal Status:</strong> {ticket.isVipMeal ? "VIP Meal Included 🍛" : "Standard"}</p>
          </div>
        </div>
      </div>
    </div>
  );
}