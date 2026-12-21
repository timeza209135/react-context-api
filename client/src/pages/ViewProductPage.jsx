import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import UserContext from "../contexts/UserContext.jsx";

function ViewProductPage() {
  const navigate = useNavigate();
  // ดึง level ของสมาชิกจากกล่องกลาง แล้วแสดงแทน (x)
  const userData = useContext(UserContext);

  return (
    <div>
      <h1 className="view-product-title">View Product Page</h1>
      <div className="view-product-container">
        <h2>Product Title</h2>
        <p>Content</p>
      </div>

      <div className="product-promotion-box">
        <h2>
          คุณคือสมาชิกในระดับ {userData.level} ดังนั้นคุณได้สิทธิพิเศษลด 50%
        </h2>
        <button onClick={() => alert("🥳🥳🥳🥳")}>กดรับสิทธิ</button>
      </div>

      <button className="back-home-button" onClick={() => navigate("/")}>
        Back to Home
      </button>
    </div>
  );
}

export default ViewProductPage;
