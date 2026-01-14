import { useEffect, useState } from "react";
import "./App.css";
function App() {
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);
  const [input, setInput] = useState("");
  const [boxes, setBoxes] = useState(Array(25).fill(null));
  const [data, setData] = useState([]);

  const randomCheck = () => {
    let b = Array(25).fill(null);
    const random = Math.ceil(Math.random() * 25) - 1;
    b[random] = "Click Me";
    setBoxes([...b]);
  };

  useEffect(() => {
    let id;
    if (running && input) {
      id = setInterval(() => {
        let b = Array(25).fill(null);
        const random = Math.ceil(Math.random() * 25) - 1;
        b[random] = "Click Me";
        setBoxes([...b]);
      }, +input * 1000);
    }
    return () => clearInterval(id);
  }, [running, input, boxes]);

  useEffect(() => {
    let sec;
    if (running) {
      sec = setInterval(() => {
        setTime((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(sec);
  }, [running]);

  console.log(time);

  const calculateTimeReaction = () => {
    setTime(0);
    setData((prev) => [...prev, { time: `${time}s` }]);
    randomCheck();
  };

  return (
    <div>
      <button
        onClick={() => {
          if (input) {
            setRunning(true);
            setBoxes([["item"], ...Array(24).fill(null)]);
          }
        }}
      >
        Start
      </button>
      <button
        onClick={() => {
          setRunning(false);
          setBoxes(Array(25).fill(null));
          setTime(0);
        }}
      >
        Pause
      </button>
      <button
        onClick={() => {
          setRunning(false);
          setInput("");
          setBoxes(Array(25).fill(null));
          setData([]);
          setTime(0);
        }}
      >
        Reset
      </button>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="value in secs"
      />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(5,60px)" }}>
        {boxes?.map((item) => (
          <button
            onClick={() => {
              if (item) calculateTimeReaction();
            }}
            style={{ height: 60, background: item && "red" }}
          >
            {/* {item} */}
          </button>
        ))}
      </div>
      <table>
        <thead>
          <tr>
            <th>Mouse Click Number</th>
            <th>Reaction Time</th>
          </tr>
        </thead>
        <tbody>
          {data?.map((item, index) => (
            <tr key={index}>
              <td>{index + 1}</td>
              <td>{item.time}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;