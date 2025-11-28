import { useEffect, useState } from "react";
import axios from "axios";

function Users() {
  const [users, setUsers] = useState([]);
  
  const getUsers = async () => {
    try {
      const res = await axios.get("http://localhost:3000/users");
      console.log("Respuesta del servidor:", res.data); // Ver qué llega
      setUsers(res.data);
    } catch (error) {
      console.error("Error:", error);
    }
  };
  
  useEffect(() => {
    getUsers();
  }, []);

  // Este useEffect se ejecuta DESPUÉS de que users cambie
  useEffect(() => {
    console.log("Estado actualizado:", users);
  }, [users]);

  return (
    <div>
      <h2>Usuarios ({users.length})</h2>
      <pre>{JSON.stringify(users, null, 2)}</pre>
    </div>
  );
}

export default Users;