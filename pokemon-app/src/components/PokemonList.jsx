import { useEffect, useState } from "react";
import axios from "axios";

function PokemonList(props) {
  const [pokemonList, setPokemonList] = useState([]);

  useEffect(() => {
    
    axios
      .get("https://pokeapi.co/api/v2/pokemon?limit=20")
      .then((response) => {
        console.log("data", response.data);
        setPokemonList(response.data.results);
      })
      .catch((err) => {
        console.log("error", err);
      });
  }, []);

  return (
    <div>
      <h2>Pokemon List</h2>

      <table>
        <thead>
          <tr>
            <th>Pokemon ID</th>
            <th>Pokemon Name</th>
          </tr>
        </thead>

        <tbody>
          {pokemonList.map((item, index) => {
            return (
              <tr
                key={index}
                onClick={() => props.onSelect(item.url)}
              >
                <td>{index + 1}</td>
                <td style={{ textTransform: "capitalize" }}>
                  {item.name}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default PokemonList;