import { Routes, Route, Link } from "react-router-dom";
import UserDashboard from "./components/UserDashboard";
import AddUser from "./components/AddUser";

function App() {
  return (
    <div>

      <Routes>
        <Route path="/users" element={<UserDashboard />} />
        <Route path="/add-user" element={<AddUser />} />
        <Route path="/" element={<UserDashboard />} />
      </Routes>

    </div>
  );
}

export default App;