import { useState, useEffect } from "react";
import axios from "axios";

function Tabs({ data }) {
  const [activeTab, setActiveTab] = useState("types");
  const [typeData, setTypeData] = useState(null);

  useEffect(() => {
    if (data.types.length > 0) {
      const url = data.types[0].type.url;

      axios.get(url).then((res) => {
        setTypeData(res.data);
      });
    }
  }, [data]);

  return (
    <div>
      <button onClick={() => setActiveTab("types")}>Types</button>
      <button onClick={() => setActiveTab("moves")}>Moves</button>
      <button onClick={() => setActiveTab("games")}>Game Indices</button>

      {activeTab === "types" && (
        <ul>
          {data.types.map((t, i) => (
            <li key={i}>{t.type.name}</li>
          ))}
        </ul>
      )}

      {activeTab === "moves" && typeData && (
        <ul>
          {typeData.pokemon.slice(0, 10).map((p, i) => (
            <li key={i}>{p.pokemon.name}</li>
          ))}
        </ul>
      )}

      {activeTab === "games" && typeData && (
        <ul>
          {typeData.moves?.slice(0, 10).map((m, i) => (
            <li key={i}>{m.name}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Tabs;