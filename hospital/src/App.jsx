import React, { useEffect, useState } from "react";

const patientsData = [
  { id: 1, name: "Ramesh Kumar", age: 45, problem: "Fever and cough", doctor: "Dr. Sharma" },
  { id: 2, name: "Anita Singh", age: 32, problem: "Headache", doctor: "Dr. Mehta" },
  { id: 3, name: "Rahul Verma", age: 28, problem: "Back pain", doctor: "Dr. Rao" },
];

const STORAGE_KEYS = {
  TREATED: "treatedPatients",
  NOT_TREATED: "notTreatedPatients",
  CURRENT: "currentPatientIndex",
  TIMER: "doctorSessionTimer",
};

export default function App() {
  const SESSION_TIME = 15 * 60; // 15 minutes

  const [currentIndex, setCurrentIndex] = useState(
    Number(localStorage.getItem(STORAGE_KEYS.CURRENT)) || 0
  );
  const [treated, setTreated] = useState(
    JSON.parse(localStorage.getItem(STORAGE_KEYS.TREATED)) || []
  );
  const [notTreated, setNotTreated] = useState(
    JSON.parse(localStorage.getItem(STORAGE_KEYS.NOT_TREATED)) || []
  );
  const [timeLeft, setTimeLeft] = useState(
    Number(localStorage.getItem(STORAGE_KEYS.TIMER)) || SESSION_TIME
  );
  const [ended, setEnded] = useState(false);

  // Timer
  useEffect(() => {
    if (ended) return;
    if (timeLeft <= 0) {
      setEnded(true);
      return;
    }
    const interval = setInterval(() => {
      setTimeLeft((t) => t - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [timeLeft, ended]);

  // Persist
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CURRENT, currentIndex);
    localStorage.setItem(STORAGE_KEYS.TREATED, JSON.stringify(treated));
    localStorage.setItem(STORAGE_KEYS.NOT_TREATED, JSON.stringify(notTreated));
    localStorage.setItem(STORAGE_KEYS.TIMER, timeLeft);
  }, [currentIndex, treated, notTreated, timeLeft]);

  const currentPatient = patientsData[currentIndex];

  const markTreated = (status) => {
    if (treated.includes(currentPatient.id) || notTreated.includes(currentPatient.id)) return;
    if (status === "treated") setTreated([...treated, currentPatient.id]);
    else setNotTreated([...notTreated, currentPatient.id]);
  };

  if (ended) {
    return (
      <div style={{ padding: 20 }}>
        <h2>Session Summary</h2>
        <p>Total Patients: {patientsData.length}</p>
        <p>Treated: {treated.length}</p>
        <p>Not Treated: {notTreated.length}</p>
        <p>Pending: {patientsData.length - treated.length - notTreated.length}</p>
      </div>
    );
  }

  return (
    <div style={{ padding: 20, maxWidth: 500, margin: "auto" }}>
      <h2>Hospital Ticket Card</h2>

      <h4>Timer: {Math.floor(timeLeft / 60)}:{String(timeLeft % 60).padStart(2, "0")}</h4>

      <div style={{ border: "1px solid #ccc", padding: 15, borderRadius: 8 }}>
        <h3>{currentPatient.name}</h3>
        <p>Age: {currentPatient.age}</p>
        <p>Problem: {currentPatient.problem}</p>
        <p>Doctor: {currentPatient.doctor}</p>

        <button onClick={() => markTreated("treated")}>Treated</button>
        <button onClick={() => markTreated("not")}>Not Treated</button>
      </div>

      <div style={{ marginTop: 10 }}>
        <button
          disabled={currentIndex === 0}
          onClick={() => setCurrentIndex((i) => i - 1)}
        >
          Previous
        </button>
        <button
          disabled={currentIndex === patientsData.length - 1}
          onClick={() => setCurrentIndex((i) => i + 1)}
        >
          Next
        </button>
      </div>

      <p style={{ marginTop: 10 }}>
        Patient {currentIndex + 1} of {patientsData.length}
      </p>

      <p>Treated: {treated.length} | Not Treated: {notTreated.length}</p>
    </div>
  );
}
