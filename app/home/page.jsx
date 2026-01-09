"use client";
import { useState, useEffect } from "react";

import { useRouter } from "next/navigation";
import { db } from "../../config/firebase"
import { collection, getDocs, query, where } from "firebase/firestore";
import Header from "../../components/Header/header"
import Footer from "../../components/Footer/page"

const HomePage = () => {
    const router = useRouter();
    const [blogText, setBlogText] = useState();
    const [user, setUser] = useState("");
    const [blogs, setBlogs] = useState([])
    const [selectedBlog, setSelectedBlog] = useState(null);
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        const storedUser = JSON.parse(localStorage.getItem("user"));

        if (!storedUser) {
            router.push("/login");
            return;
        }

        console.log("storedUser", storedUser);

        setUser(storedUser);

        const fetchBlogs = async () => {
            try {
                const q = query(
                    collection(db, "blogs"),
                    where("userId", "==", storedUser.uid)
                );

                const querySnapshot = await getDocs(q);

                const blogsArray = querySnapshot.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data(),
                }));

                setBlogs(blogsArray);
            } catch (error) {
                console.error("Error fetching blogs:", error);
            }
        };

        fetchBlogs();
    }, [router]);



    const handleSubmit = async () => {
        if (!blogText.trim()) return alert("Please enter a title");

        try {
            setLoading(true)
            const res = await fetch("/api/generate-blog", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    title: blogText,
                    userId: user.uid,
                }),
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.error);
            }
            setBlogText(data.content)

        } catch (error) {
            console.error(error);
            alert("Failed to generate blog");
        } finally {
            setLoading(false)
        }
    };


    return (
        <div className="flex flex-col min-h-screen ">
            {/* Header */}

            <Header />

            <div className="flex flex-1 w-full">
                {/* Sidebar */}
                <aside className="bg-gray-200 p-3 w-48 flex flex-col gap-2">
                    <h1 className="">Your blogs</h1>
                    {blogs.length === 0 ? (
                        <p>No blogs found</p>
                    ) : (
                        blogs.map((blog, index) => (
                            <div
                                key={blog.id}
                                onClick={() => setSelectedBlog(blog)}
                                className={`flex gap-3 items-start p-3 rounded-lg cursor-pointer transition 
                                        ${selectedBlog?.id === blog.id
                                        ? "bg-green-100  border-green-500"
                                        : "bg-gray-50 hover:bg-gray-100"
                                    }`}
                            >
                                <span className="text-sm ">{index + 1}.</span>
                                <p className="text-sm line-clamp-1">{blog.title}</p>
                            </div>
                        ))
                    )}
                </aside>

                {/* Main Screen */}
                <main className="flex-1 p-4 flex flex-col">
                    <div className="text-center mt-10 mb-10">
                        <h1 className="text-3xl font-bold">
                            Your AI-powered writing partner for blog posts <br />
                            that inform, inspire, and convert.
                        </h1>
                        <p className="mt-5 text-xl">
                            Generate blog posts that inform, inspire, and convert using AI.
                        </p>
                    </div>


                    <div className="flex flex-col justify-center mx-auto w-full max-w-3xl gap-4">

                        {/* Textarea Wrapper */}
                        <div className="relative w-full">
                            <textarea
                                className="border border-gray-400 p-4 w-full rounded"
                                style={{ height: "220px" }}
                                placeholder="Write a blog about.....!"
                                value={blogText}
                                onChange={(e) => setBlogText(e.target.value)}
                                disabled={loading}
                            />

                            {/* Loader Overlay */}
                            {loading && (
                                <div className="absolute inset-0 flex items-center justify-center bg-white/60 rounded">
                                    <span className="animate-spin border-4 border-black border-t-transparent rounded-full w-8 h-8"></span>
                                </div>
                            )}
                        </div>

                        {/* Button */}
                        <button
                            className={`px-6 py-3 rounded text-white font-semibold 
                            ${loading ? "bg-gray-400 cursor-not-allowed" : "bg-green-500 hover:bg-green-400"}`}
                            onClick={handleSubmit}
                            disabled={loading}
                        >
                            {loading ? (
                                <div className="flex items-center gap-2 justify-center">
                                    <span className="animate-spin border-2 border-white border-t-transparent rounded-full w-5 h-5"></span>
                                    Generating.....!
                                </div>
                            ) : (
                                "Generate Blog"
                            )}
                        </button>

                    </div>

                    {/* PRO subscription */}
                    {/* <div className="fixed top-30 right-8">
                        <button className="px-6 py-3 cursor-pointer bg-red-500 text-white font-semibold rounded-lg hover:bg-red-400">
                            Subscribe to PRO
                        </button>
                    </div> */}
                    <div>
                        {
                            selectedBlog && (
                                <div className="bg-gray-100 p-10 rounded-xl mt-5">
                                    <h1 className="text-3xl font-bold">
                                        {selectedBlog.title}
                                    </h1>
                                    <p>
                                        {selectedBlog.content}
                                    </p>
                                </div>
                            )
                        }
                    </div>
                </main>
            </div>
            {/* <Footer/> */}
        </div>
    );
};

export default HomePage;
