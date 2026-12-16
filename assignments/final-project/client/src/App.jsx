import { Routes, Route, Link } from "react-router-dom"; //react router imports
import Desk from "./pages/Desk.jsx"; //imported exported function
//import Stats from "./pages/Stats.jsx";
//import Archive from "./pages/Archive.jsx"; these are unused

function App() {

  return (
    <>
      <div>
        <nav>
          <Link to="/">Desk</Link> {/*link to desk page*/}
        </nav>

        <Routes>
          <Route path="/" element={<Desk />} />
        </Routes>
      </div>
    </>
  )
}

export default App //export function
