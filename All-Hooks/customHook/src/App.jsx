import React from "react";
import useLocalStorage from "./hook/useLocalStorage";

function App() {

  const [name, setName] = useLocalStorage("username", "");

  return (
    <div>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter your name"
      />

      <h2>Hello {name}</h2>
    </div>
  );
}

export default App;