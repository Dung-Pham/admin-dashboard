import { auth } from "../../firebase-config";

export const getUID = () =>{
  // Lấy uid từ người dùng hiện tại
  const user = auth.currentUser;
  console.log('day la auth', auth);

  if (!user) {
    throw new Error("Người dùng chưa đăng nhập");
  }
  const uid = user.uid;
  return uid
}