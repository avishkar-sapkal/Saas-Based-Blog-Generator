import { NextResponse } from "next/server";
import OpenAI from "openai";
import { db } from "@/config/firebase";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";

export async function POST(req) {
    try {
        console.log("post hit");
        console.log("req",req);
        
        const body = await req.json();

        const { title, userId } = body;

        if (!title || !userId) {
            return NextResponse.json(
                { error: "Title or userId missing" },
                { status: 400 }
            );
        }

        if (!process.env.OPENAI_API_KEY) {
            return NextResponse.json(
                { error: "OPENAI_API_KEY is not set" },
                { status: 500 }
            );
        }
        const openai = new OpenAI({
            apiKey: process.env.OPENAI_API_KEY,

        });

        const aiResponse = await openai.responses.create({
            model: "gpt-4o-mini",
            input: `Write a complete SEO-friendly blog on the topic: "${title}"`,
        });


        const content =
            aiResponse.output_text ||
            aiResponse.output?.[0]?.content?.[0]?.text;

        if (!content) {
            return NextResponse.json(
                { error: "AI returned empty content" },
                { status: 500 }
            );
        }

        await addDoc(collection(db, "blogs"), {
            title,
            content,
            userId,
            createdAt: serverTimestamp(),
        });

        return NextResponse.json({ content,title });
    } catch (error) {
        console.error("API ERROR:", error);
        return NextResponse.json(
            { error: error.message || "Internal Server Error" },
            { status: 500 }
        );
    }
}
