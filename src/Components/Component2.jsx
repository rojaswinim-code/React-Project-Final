import React, { useContext } from "react";
import { AppContext } from "../App";
import Component3 from "./Component3";

function Component2() {
  const { course } = useContext(AppContext);

  return (
    <div className="card">
      <h2>Component 2</h2>
      <p>Course: {course}</p>

      <Component3 />
    </div>
  );
}

export default Component2;