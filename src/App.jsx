import { useEffect, useState } from "react";
import "./App.css";

import DoctorCard from "./components/DoctorCard";
import SearchBar from "./components/SearchBar";
import FilterBar from "./components/FilterBar";

import { fetchDoctors } from "./services/api";

function App() {
const [doctors, setDoctors] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState("");

const [searchTerm, setSearchTerm] =
useState("");

const [availableOnly, setAvailableOnly] =
useState(false);

const [sortOption, setSortOption] =
useState("");

useEffect(() => {
async function fetchData() {
try {
const data =
await fetchDoctors();

    const mappedDoctors =
      data.map((user) => ({
        id: user.id,
        name: user.name,
        specialization:
          user.company.name,
        email: user.email,
        experience:
          Math.floor(
            Math.random() * 15
          ) + 1,
        fee:
          Math.floor(
            Math.random() * 1000
          ) + 300,
        available:
          Math.random() > 0.5,
      }));

    setDoctors(mappedDoctors);
  } catch (err) {
    setError(err.message);
  } finally {
    setLoading(false);
  }
}

fetchData();

}, []);

const filteredDoctors = doctors
.filter(
(doctor) =>
doctor.name
.toLowerCase()
.includes(
searchTerm.toLowerCase()
) ||
doctor.specialization
.toLowerCase()
.includes(
searchTerm.toLowerCase()
)
)
.filter(
(doctor) =>
!availableOnly ||
doctor.available
)
.sort((a, b) => {
if (
sortOption ===
"experience"
) {
return (
b.experience -
a.experience
);
}

  if (
    sortOption === "fee"
  ) {
    return (
      a.fee - b.fee
    );
  }

  return 0;
});

if (loading)
return <h2>Loading...</h2>;

if (error)
return <h2>{error}</h2>;

return ( <div className="container"> <h1>
🏥 Medical Appointment Dashboard </h1>

  <SearchBar
    searchTerm={searchTerm}
    setSearchTerm={
      setSearchTerm
    }
  />

  <FilterBar
    availableOnly={
      availableOnly
    }
    setAvailableOnly={
      setAvailableOnly
    }
    sortOption={
      sortOption
    }
    setSortOption={
      setSortOption
    }
  />

  <p className="doctor-count">
    Doctors Found:
    {" "}
    {filteredDoctors.length}
  </p>

  <div className="doctor-grid">
    {filteredDoctors.map(
      (doctor) => (
        <DoctorCard
          key={doctor.id}
          doctor={doctor}
        />
      )
    )}
  </div>
  <footer className="footer">
  © 2025 Medical Appointment Dashboard
</footer>
</div>



);
}

export default App;
