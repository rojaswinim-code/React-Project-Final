// ParentComponent.js
import React from "react";
import ChildComponent from "./ChildComponent";

function ParentComponent() {
  return (
    <div className="container">
      <h1 className="title">Employee Details</h1>

      <div className="card-container">
        <ChildComponent
          name="Rojaswini"
          age={22}
          role="Frontend Developer"
          location="Banglore"
          skills="React, JavaScript, CSS, HTML"
        />

        <ChildComponent
          name="Sathya"
          age={28}
          role="Backend Developer"
          location="Hyderabad"
          skills="Node.js, Express, MongoDB, React"
        />

        <ChildComponent
          name="Pavan"
          age={25}
          role="UI/UX Designer"
          location="Chennai"
          skills="Figma, Photoshop, Canva, Youcam"
        />
      </div>
    </div>
  );
}

export default ParentComponent;