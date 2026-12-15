import { Routes, Route, Link } from "react-router-dom";
import Desk from "./pages/Desk.jsx";
import Stats from "./pages/Stats.jsx";
import Archive from "./pages/Archive.jsx";

function App() {

  return (
    <>
      <div>
        <nav>
          <Link to="/">Desk</Link>
          <Link to="/stats">Stats</Link>
          <Link to="/archive">Archive</Link>
        </nav>

        <Routes>
          <Route path="/" element={<Desk />} />
          <Route path="/stats" element={<Stats />} />
          <Route path="/archive" element={<Archive />} />
        </Routes>
      </div>
    </>
  )
}

export default App
