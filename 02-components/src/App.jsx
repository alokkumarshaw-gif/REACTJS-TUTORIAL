import React from "react";
import card from "./components/card"

const App = () => {

  const user = 'Alok'
  return (
    <div>
      <div className="card">
        <h1>Alok</h1>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Totam
          corrupti tenetur, quam nostrum consectetur eum dolore impedit
          aspernatur fugiat facere commodi reiciendis consequatur officiis
          aperiam voluptates sapiente, ea reprehenderit ab.
        </p>
      </div>
      <div>
        <h1>Hello, Guys I am {user}</h1>
      </div>
      {card()}
    
    </div>
  );
};

export default App;
