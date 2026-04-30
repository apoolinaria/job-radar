import { useEffect, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";

function App() {
  const [message, setMessage] = useState();
  useEffect(() => {
    fetch("api/v1/health/index")
      .then((res) => {
        setMessage(res.message);
      })
      .catch((err) => {
        setMessage(err);
      });
  });
  console.log(message);

  return (
    <>
      <>hello</>

      {message}
    </>
  );
}

export default App;
  