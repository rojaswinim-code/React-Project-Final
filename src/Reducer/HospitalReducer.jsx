export const initialState = {
  patients: 100,
};

export const HospitalReducer = (
  state,
  action
) => {
  switch (action.type) {
    case "ADD_PATIENT":
      return {
        patients:
          state.patients + 1,
      };

    case "REMOVE_PATIENT":
      return {
        patients:
          state.patients - 1,
      };

    default:
      return state;
  }
};