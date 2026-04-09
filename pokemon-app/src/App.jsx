import { useState } from "react";
import PokemonList from "./components/PokemonList";
import PokemonDetail from "./components/PokemonDetail";

function App() {
  const [selectedPokemon, setSelectedPokemon] = useState(null);

  return (
    <div className="container">
  <h1>Pokemon App</h1>
      {!selectedPokemon ? (
        <PokemonList onSelect={setSelectedPokemon} />
      ) : (
        <PokemonDetail
          pokemon={selectedPokemon}
          onBack={() => setSelectedPokemon(null)}
        />
      )}
    </div>
  );
}

export default App;