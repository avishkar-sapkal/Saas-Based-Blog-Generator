"use client";

import { useState } from "react";
import { auth, db } from "../../config/firebase";
import Link from "next/link";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { useRouter } from "next/navigation";

const Signup = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const router = useRouter();

    const handleSignup = async () => {
        try {
            const userCredential = await createUserWithEmailAndPassword(
                auth,
                email,
                password
            );

            console.log("UCS",userCredential);
            
            const user = userCredential.user;

            await setDoc(doc(db, "users", user.uid), {
                email: user.email,
                createdAt: serverTimestamp(),
            });

            router.push("/login");

        } catch (error) {
            alert(error.message)
            console.error("Signup Error:", error.message);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center">
            <div className="w-100 p-6 border rounded bg-gray-100">
                <h2 className="text-2xl font-bold mb-4">Sign Up</h2>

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
                    onClick={handleSignup}
                    className="bg-blue-500 text-white w-full p-2 rounded"
                >
                    Sign Up
                </button>

                <p className="mt-3 text-sm">
                    Already have an account?{" "}
                    <Link href="/login" className="text-blue-600 underline">
                        Login
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default Signup;
