import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Management from "./pages/Management";
import FamilyCreate from "./pages/FamilyCreate";
import MemberCreate from "./pages/MemberCreate";
import AdminMemberCreate from "./pages/AdminMemberCreate";
import InviteAccept from "./pages/InviteAccept";
import Settings from "./pages/Settings";
import NotFound from "./pages/NotFound";
import LoginFailure from "./pages/LoginFailure";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/management" element={<Management />} />
        <Route path="/create" element={<FamilyCreate />} />
        <Route path="/invite/:token" element={<MemberCreate />} />
        <Route path="/admin/member/create" element={<AdminMemberCreate />} />
        <Route path="/invite/accept" element={<InviteAccept />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/login/failure" element={<LoginFailure />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  )
}

export default App