import { useEffect, useState } from "react";

function useRooms() {
  const [rooms, setRooms] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setRooms(data))
      .catch((err) => console.log(err));
  }, []);

  return rooms;
}

export default useRooms;