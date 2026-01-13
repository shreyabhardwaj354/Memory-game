import { useState } from "react";
import img100 from "./images/100.png";
import img200 from "./images/200.png";
import img300 from "./images/300.png";
import img400 from "./images/400.png";
import img500 from "./images/500.png";
import img600 from "./images/600.png";
import imgbkg from "./images/bkg.png";

const info = [
  {
    id: 1,
    no: 100,
    img: img100,
  },
  {
    id: 2,
    no: 500,
    img: img500,
  },
  {
    id: 3,
    no: 200,
    img: img200,
  },
  {
    id: 4,
    no: 400,
    img: img400,
  },

  {
    id: 5,
    no: 300,
    img: img300,
  },

  {
    id: 6,
    no: 100,
    img: img100,
  },

  {
    id: 7,
    no: 600,
    img: img600,
  },
  {
    id: 8,
    no: 300,
    img: img300,
  },
  {
    id: 9,
    no: 400,
    img: img400,
  },
  {
    id: 10,
    no: 200,
    img: img200,
  },
  {
    id: 11,
    no: 600,
    img: img600,
  },
  {
    id: 12,
    no: 500,
    img: img500,
  },
];

function App() {
  return (
    <div className="app">
      <Card />
    </div>
  );
}

function Card() {
  const [choice, setChoice] = useState(null);
  const [selected, setSelected] = useState([]);
  const [No, setNo] = useState(null);

  function handleClick(card) {
    if (choice === card.no && No !== card.id) {
      setSelected((prev) => [...prev, choice]);
      setNo(card.id);
    } else {
      setChoice(card.no);
      setNo(card.id);
    }
  }

  function handleImg(card) {
    let Img = imgbkg;
    if (choice === card.no && No === card.id) Img = card.img;
    selected.forEach((selectedId) => {
      if (card.no === selectedId) Img = card.img;
    });

    return Img;
  }

  function isFlipped(card) {
    return choice === card.no || selected.includes(card.no);
  }
  function handleRestart() {
    setChoice(null);
    setSelected([]);
    setNo(null);
  }

  return (
    <div className="game">
      <div className="component">
        {info.map((card) => (
          <div className="cards" key={card.id}>
            <img
              src={handleImg(card)}
              alt={card.no}
              onClick={() => handleClick(card)}
              className="img"
            ></img>
          </div>
        ))}
      </div>
      <button className="restart" onClick={handleRestart}>
        Restart
      </button>
    </div>
  );
}

export default App;
