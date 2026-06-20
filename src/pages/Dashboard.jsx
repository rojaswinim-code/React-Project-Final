import { useReducer } from "react";

const initialState = {
  patients: 120,
  doctors: 25,
  appointments: 45,
};

function reducer(state, action) {
  switch (action.type) {
    case "ADD_PATIENT":
      return {
        ...state,
        patients: state.patients + 1,
      };

    case "ADD_APPOINTMENT":
      return {
        ...state,
        appointments: state.appointments + 1,
      };

    default:
      return state;
  }
}

function Dashboard() {
  const [state, dispatch] = useReducer(
    reducer,
    initialState
  );

  return (
    <div className="container">
      <h1>Hospital Dashboard</h1>

      <div className="dashboard-cards">
        <div className="dashboard-card">
          <h2>{state.patients}</h2>
          <p>Total Patients</p>

          <button
            onClick={() =>
              dispatch({ type: "ADD_PATIENT" })
            }
          >
            Add Patient
          </button>
        </div>

        <div className="dashboard-card">
          <h2>{state.doctors}</h2>
          <p>Total Doctors</p>
        </div>

        <div className="dashboard-card">
          <h2>{state.appointments}</h2>
          <p>Appointments</p>

          <button
            onClick={() =>
              dispatch({
                type: "ADD_APPOINTMENT",
              })
            }
          >
            Add Appointment
          </button>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;