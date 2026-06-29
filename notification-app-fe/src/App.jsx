import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import PriorityNotifications from "./pages/PriorityNotifications";
import NotificationsPage from "./pages/NotificationsPage";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<PriorityNotifications />} />
        <Route
          path="/notifications"
          element={<NotificationsPage />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;