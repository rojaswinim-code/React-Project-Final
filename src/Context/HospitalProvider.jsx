import { HospitalContext } from "./HospitalContext";

function HospitalProvider({
  children,
}) {
  const hospitalName =
    "MediCare Hospital";

  return (
    <HospitalContext.Provider
      value={{ hospitalName }}
    >
      {children}
    </HospitalContext.Provider>
  );
}

export default HospitalProvider;