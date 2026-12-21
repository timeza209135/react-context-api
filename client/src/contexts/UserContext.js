import { createContext } from "react";

// สร้าง Context สำหรับเก็บข้อมูลผู้ใช้ (userData) เพื่อแชร์ให้ทุก Component ใช้ได้
export const UserContext = createContext(null);
