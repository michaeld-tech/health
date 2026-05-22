// src/App.jsx
import { useState } from "react";
import Nav            from "./layouts/Nav";
import HomePage       from "./pages/HomePage";
import ChatPage       from "./pages/ChatPage";
import OutbreaksPage  from "./pages/OutbreaksPage";
import FirstAidPage   from "./pages/FirstAidPage";
import CaregiversPage from "./pages/CaregiversPage";
import "./index.css";

export default function App() {
  const [page, setPage] = useState("home");

  return (
    <div style={{ minHeight: "100vh", background: "#0a0e14", color: "#fff" }}>
      <Nav page={page} setPage={setPage} />

      {page === "home"       && <HomePage       setPage={setPage} />}
      {page === "chat"       && <ChatPage />}
      {page === "outbreaks"  && <OutbreaksPage />}
      {page === "firstaid"   && <FirstAidPage />}
      {page === "caregivers" && <CaregiversPage />}
    </div>
  );
}
