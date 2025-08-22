import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Link, useNavigate } from "react-router-dom"
import { useDispatch } from 'react-redux';
import { useState } from "react"
import { toast } from "sonner"
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase-config";
import { login } from "../features/authSlice"
import { getDoc, doc } from "firebase/firestore";
import { db } from "../firebase-config";
const LoginPage = () => {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const navigator = useNavigate();
  const dispatch = useDispatch();

  const getUser = async(uid) => {
    const docRef = doc(db, "users", uid);
    console.log("Querying user with ID:", docRef);
    try {
      const querySnapshot = await getDoc(docRef);
      if (!querySnapshot.exists()) {
        toast.error("User not found");
        return null;
      }
      const user = querySnapshot.data();
      console.log("User found:", user);
      return user;
    } catch (error) {
      console.error("Error fetching user:", error);
      toast.error("Error fetching user data");
      return null;
    }

  };
  const handleLogin = async (e) => {
    // Logic for handling login can be implemented here
    if (email && password) {
      e.preventDefault()
      const userCredential = await signInWithEmailAndPassword(auth, email, password)
      toast.success("Login successful!")
      console.log("User logged in:", userCredential.user.uid)
      const user = await getUser(userCredential.user.uid)
      if (user.userName) {
        dispatch(login(user)); // Dispatch chỉ khi có dữ liệu
        console.log("User day:", user);
        if (user.role === 2) navigator('/');
        else navigator('/dashboard');
      }
      console.log("User dataaaaa:", user);

    } else {
      toast.error("Please enter both email and password.")
    }
  }
  return (
    <div className='w-full h-screen flex flex-col gap-4 items-center justify-center bg-blue-50'>
      <Link to ='/'><h1 className="text-2xl font-bold">Shopping Cart</h1></Link>
      <Card className="w-full max-w-sm h-fit">
        <CardHeader>
          <CardTitle>Login to your account</CardTitle>
          <CardDescription>
            Enter your email below to login to your account
          </CardDescription>
          <CardAction>
            <Button variant="link">Sign Up</Button>
          </CardAction>
        </CardHeader>
        <CardContent>
          <form>
            <div className="flex flex-col gap-6">
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="m@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="grid gap-2">
                <div className="flex items-center">
                  <Label htmlFor="password">Password</Label>
                  <a
                    href="#"
                    className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                  >
                    Forgot your password?
                  </a>
                </div>
                <Input
                  id="password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                />
              </div>
            </div>
          </form>
        </CardContent>
        <CardFooter className="flex-col gap-2">
          <Button className="w-full" onClick={handleLogin}>
            Login
          </Button>
          <Button variant="outline" className="w-full">
            Login with Google
          </Button>
        </CardFooter>
      </Card>

    </div>

  );
}

export default LoginPage;