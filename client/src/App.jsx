import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Management from "./pages/Management";
import FamilyCreate from "./pages/FamilyCreate";
import MemberCreate from "./pages/MemberCreate";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/management" element={<Management />} />
        <Route path="/create" element={<FamilyCreate />} />
        <Route path="/invite/:familyId" element={<MemberCreate />} />
      </Routes>
    </Router>
  )
}

export default App