"use client";

import { useEffect, useState } from "react";
import { signOut } from "firebase/auth";
import { auth } from "../../config/firebase";
import { useRouter } from "next/navigation";

const Header = () => {
  const [user, setUser] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      localStorage.removeItem("user");
      router.push("/login");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <>
      <header className="bg-gray-200 flex justify-between px-6 py-4">
        <h1 className="text-4xl font-bold">Free AI Blog Generator</h1>

        {user && (
          <div>
            <h1>{user.email}</h1>
            <button
              className="bg-red-500 text-white rounded px-4 py-1 font-semibold hover:bg-red-300"
              onClick={handleLogout}
            >
              Logout
            </button>
          </div>
        )}
      </header>

    </>


  );
};

export default Header;
