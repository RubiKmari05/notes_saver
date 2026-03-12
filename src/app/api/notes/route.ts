import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function GET() {
    try {
        const { data: notes, error } = await supabase
            .from("notes")
            .select("*")
            .order("created_at", { ascending: false });

        if (error) {
            console.error("Supabase error fetching notes:", error);
            return NextResponse.json({ error: error.message }, { status: 500 });
        }

        return NextResponse.json(notes);
    } catch (error) {
        console.error("System error fetching notes:", error);
        return NextResponse.json(
            { error: "Internal Server Error" },
            { status: 500 }
        );
    }
}

export async function POST(req: Request) {
    try {
        const { title, description } = await req.json();

        // Basic validation
        if (!title || !description) {
            return NextResponse.json(
                { error: "Title and description are required" },
                { status: 400 }
            );
        }

        const { data: note, error } = await supabase
            .from("notes")
            .insert([{ title, description }])
            .select()
            .single();

        if (error) {
            console.error("Supabase error creating note:", error);
            return NextResponse.json({ error: error.message }, { status: 500 });
        }

        return NextResponse.json(note, { status: 201 });
    } catch (error) {
        console.error("System error creating note:", error);
        return NextResponse.json(
            { error: "Internal Server Error" },
            { status: 500 }
        );
    }
}
