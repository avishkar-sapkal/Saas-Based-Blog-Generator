"use client";

import { useState } from "react";
import { auth, db } from "../../config/firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useRouter } from "next/navigation";
import Link from "next/link";

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const router = useRouter();

    const handleLogin = async () => {
        try {
            const userCredential = await signInWithEmailAndPassword(
                auth,
                email,
                password
            );
            console.log("UC",userCredential);
            

            const user = userCredential.user;

            localStorage.setItem("user", JSON.stringify({
                uid: user.uid,
                email: user.email
            })
            );

            router.push("/home");
        } catch (error) {
            alert(error.message)
            console.error("Login error:", error.message);
        }
    };


    return (
        <div className="min-h-screen flex items-center justify-center">
            <div className="w-100 p-6 border rounded bg-gray-100">
                <h2 className="text-2xl font-bold mb-4">Login</h2>

                <input
                    type="email"
                    placeholder="Email"
                    className="border p-2 w-full mb-3"
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Password"
                    className="border p-2 w-full mb-4"
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button
                    onClick={handleLogin}
                    className="bg-green-500 text-white w-full p-2 rounded"
                >
                    Login
                </button>

                <p className="mt-3 text-sm">
                    Don’t have an account?{" "}
                    <Link href="/signup" className="text-blue-600 underline">
                        Sign up
                    </Link>
                </p>
                {/* <p className="mt-3 text-end text-sm">
                    <Link href="#" className="text-blue-600 underline">
                        Forget Password?
                    </Link>
                </p> */}
            </div>
        </div>
    );
};

export default Login;
