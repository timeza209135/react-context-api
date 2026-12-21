import { useContext } from "react";
import { UserContext } from "../contexts/UserContext.js";

function AppHeader() {
  // ดึง userData จาก UserContext (ส่งมาจาก Provider ใน App)
  const userData = useContext(UserContext);
  return (
    <div className="app-header-container">
      <h1 className="app-title">Products</h1>
      {/* แสดง username จาก userData */}
      <h2>สวัสดีคุณ {userData.username}</h2>
    </div>
  );
}

export default AppHeader;
