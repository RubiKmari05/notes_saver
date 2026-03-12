import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function PUT(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const { title, description } = await req.json();

        if (!title || !description) {
            return NextResponse.json(
                { error: "Title and description are required" },
                { status: 400 }
            );
        }

        const { data: note, error } = await supabase
            .from("notes")
            .update({ title, description })
            .eq("id", id)
            .select()
            .single();

        if (error) {
            console.error("Supabase error updating note:", error);
            return NextResponse.json({ error: error.message }, { status: 500 });
        }

        return NextResponse.json(note);
    } catch (error) {
        console.error("System error updating note:", error);
        return NextResponse.json(
            { error: "Internal Server Error" },
            { status: 500 }
        );
    }
}

export async function DELETE(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;

        const { error } = await supabase
            .from("notes")
            .delete()
            .eq("id", id);

        if (error) {
            console.error("Supabase error deleting note:", error);
            return NextResponse.json({ error: error.message }, { status: 500 });
        }

        return new NextResponse(null, { status: 204 });
    } catch (error) {
        console.error("System error deleting note:", error);
        return NextResponse.json(
            { error: "Internal Server Error" },
            { status: 500 }
        );
    }
}
