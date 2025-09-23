import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import InsertUser from "../components/InsertUser";
import LookupUser from "../components/LookupUser";

function App() {
  return (
    <Router>
      <div className="container py-4">
        <nav className="mb-4">
          <Link to="/" className="btn btn-outline-primary me-2">
            Enter data
          </Link>
          <Link to="/lookup" className="btn btn-outline-secondary">
            Lookup user
          </Link>
        </nav>

        <Routes>
          <Route path="/" element={<InsertUser />} />
          <Route path="/lookup" element={<LookupUser />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
