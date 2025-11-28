import { useEffect, useState } from "react";
import axios from "axios";

function Cities () {
    const [cities, setCities] = useState([]);
    const getCities = async () => {
        try{
            const res = await axios.get("http://localhost:3000/cities");
            console.log("Respuesta del servidor:", res.data);
            setCities (res.data);
        } catch (error) {
            console.error("Error fetching cities:", error);
        }
    }

    useEffect(() => {
        getCities()
    }, [])

      useEffect(() => {
        console.log("Estado actualizado:", cities);
      }, [cities]);

      return (
        <div>
            <h2>Ciudades</h2>
            <pre>{JSON.stringify(cities, null, 2)}</pre>
        </div>
      )
}

export default Cities;