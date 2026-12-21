import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
// นำเข้า UserContext เพื่อใช้ส่งข้อมูล userData ลงไปให้ Component ลูก
import { UserContext } from "./contexts/UserContext.js";

import HomePage from "./pages/HomePage.jsx";
import ViewProductPage from "./pages/ViewProductPage.jsx";

function App() {
  const userData = {
    username: "John",
    avatar: "https://placedog.net/100/100",
    level: "platinum",
  };

  return (
    // ครอบแอปด้วย Provider และส่ง userData ผ่าน value
    // ทำให้ทุก Component ด้านในเรียกใช้ userData ได้ด้วย useContext
    <UserContext.Provider value={userData}>
      <div className="App">
        <Router>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/product/view/:id" element={<ViewProductPage />} />
          </Routes>
        </Router>
      </div>
    </UserContext.Provider>
  );
}

export default App;
