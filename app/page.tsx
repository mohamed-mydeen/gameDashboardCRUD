"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [games, setGames] = useState<any[]>([]);
  const [name, setName] = useState("");
  const [editId, setEditId] = useState<number | null>(null);

  const fetchGames = async () => {
    const res = await fetch("http://localhost:5000/games");
    const data = await res.json();
    setGames(data);
  };

  useEffect(() => {
    fetchGames();
  }, []);

  const addOrUpdateGame = async () => {
    if (editId) {
      await fetch(`http://localhost:5000/games/${editId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name }),
      });
      setEditId(null);
    } else {
      await fetch("http://localhost:5000/games", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name }),
      });
    }
    setName("");
    fetchGames();
  };

  const deleteGame = async (id: number) => {
    await fetch(`http://localhost:5000/games/${id}`, {
      method: "DELETE",
    });
    fetchGames();
  };

  const editGame = (game: any) => {
    setName(game.name);
    setEditId(game.id);
  };
  const btnStyle = {
  marginLeft: "10px",
  padding: "6px 12px",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer"
};

const editBtn = {
  ...btnStyle,
  backgroundColor: "#4CAF50",
  color: "white"
};

const deleteBtn = {
  ...btnStyle,
  backgroundColor: "#f44336",
  color: "white"
};


  return (
    <div style={{ padding: 30 }}>
      <h2>Game Dashboard</h2>

      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Game name"
      />
      <button style={btnStyle} onClick={addOrUpdateGame}>
        {editId ? "Update" : "Add"}
      </button>

      <ul>
        {games.map((game) => (
          <li key={game.id}>
            {game.name}
            <br/>
            <button style={editBtn} onClick={() => editGame(game)}>Edit</button>
            <button style={deleteBtn} onClick={() => deleteGame(game.id)}>Delete</button>

          </li>
        ))}
      </ul>
    </div>
  );
}
