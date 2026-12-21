import { createContext } from "react";

// กล่องกลางสำหรับเก็บข้อมูลผู้ใช้
// ค่าเริ่มต้นเป็น null เพราะข้อมูลจริงจะถูกส่งเข้ามาตอนที่ App ห่อด้วย Provider
const UserContext = createContext(null);

export default UserContext;
