import { useReducer } from "react";

import {
  hospitalReducer,
  initialState,
} from "../reducer/hospitalReducer";

function Dashboard() {
  const [state, dispatch] =
    useReducer(
      hospitalReducer,
      initialState
    );

  return (
    <div className="container">
      <h1>Hospital Dashboard</h1>

      <h2>
        Total Patients:
        {state.patients}
      </h2>

      <button
        onClick={() =>
          dispatch({
            type: "ADD_PATIENT",
          })
        }
      >
        Add Patient
      </button>

      <button
        onClick={() =>
          dispatch({
            type:
              "REMOVE_PATIENT",
          })
        }
      >
        Remove Patient
      </button>
    </div>
  );
}

export default Dashboard;