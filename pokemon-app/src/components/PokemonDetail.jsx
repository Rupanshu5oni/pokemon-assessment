import { useEffect, useState } from "react";
import axios from "axios";
import Tabs from "./Tabs";

function PokemonDetail(props) {
  const [pokemonData, setPokemonData] = useState(null);

  useEffect(() => {
    
    axios
      .get(props.pokemon)
      .then((response) => {
        console.log("pokemon details", response.data);
        setPokemonData(response.data);
      })
      .catch((err) => {
        console.log("error", err);
      });
  }, [props.pokemon]);

  if (!pokemonData) {
    return <p>Loading Pokemon...</p>;
  }

  return (
    <div className="card">
      <button onClick={props.onBack}>Back</button>

      <h2 style={{ textTransform: "capitalize" }}>
        {pokemonData.name}
      </h2>

      <img
        src={pokemonData.sprites.front_default}
        alt="pokemon"
        width="120"
      />

      <Tabs data={pokemonData} />
    </div>
  );
}

export default PokemonDetail;