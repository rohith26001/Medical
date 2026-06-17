function DoctorCard({ doctor }) {
return ( <div className="doctor-card">

  <img
    src={`https://i.pravatar.cc/150?img=${doctor.id}`}
    alt={doctor.name}
    className="doctor-avatar"
  />

  <h3>{doctor.name}</h3>

  <p>
    <strong>Specialization:</strong>{" "}
    {doctor.specialization}
  </p>

  <p>
    <strong>Contact:</strong>{" "}
    {doctor.email}
  </p>

  <p>
    <strong>Experience:</strong>{" "}
    {doctor.experience} Years
  </p>

  <p>
    <strong>Consultation Fee:</strong>{" "}
    ₹{doctor.fee}
  </p>

  <p>
    <strong>Status:</strong>{" "}
    <span
      className={
        doctor.available
          ? "available"
          : "unavailable"
      }
    >
      {doctor.available
        ? "Available"
        : "Unavailable"}
    </span>
  </p>

</div>


);
}

export default DoctorCard;
