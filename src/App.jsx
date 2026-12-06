import { useState, useEffect } from "react";
import Scoreboard from "./components/Scoreboard";
import Card from "./components/Card";
import "./App.css";

function App() {
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [pokemonList, setPokemonList] = useState([]);
  const [clicked, setClicked] = useState([]);
  const [won, setWon] = useState(false);
  function shuffle(array) {
    const copy = [...array];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }
  function handleCardClick(id) {
    if (clicked.includes(id)) {
      setScore(0);
      setClicked([]);
    } else {
      const newScore = score + 1;
      setClicked([...clicked, id]);
      setScore(newScore);
      setBestScore(Math.max(bestScore, newScore));
      setPokemonList(shuffle(pokemonList));
      if (newScore === 12) {
        setWon(true);
      }
    }
  }
  useEffect(() => {
    const ids = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
    Promise.all(
      ids.map((id) =>
        fetch(`https://pokeapi.co/api/v2/pokemon/${id}`).then((res) =>
          res.json(),
        ),
      ),
    ).then((results) => {
      setPokemonList(shuffle(results));
    });
  }, []);

  return (
    <div>
      <h1>Memory Card</h1>
      <Scoreboard score={score} bestScore={bestScore} />
      {won && <h2>you won! 🎉</h2>}

      <div className="card-grid">
        {pokemonList.map((pokemon) => (
          <Card
            key={pokemon.id}
            name={pokemon.name}
            image={pokemon.sprites.front_default}
            onClick={() => handleCardClick(pokemon.id)}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
