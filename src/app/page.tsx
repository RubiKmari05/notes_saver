import NotesDashboard from "@/components/NotesDashboard";
import { supabase } from "@/lib/supabase";
import { Note } from "@/types/note";

// Fetch notes on server to pass as initial data
async function getNotes(): Promise<Note[]> {
  const { data: notes, error } = await supabase
    .from("notes")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching initial notes:", error);
    return [];
  }

  return notes || [];
}

export const revalidate = 0; // Disable static rendering for this page

export default async function Home() {
  const initialNotes = await getNotes();

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950/50 selection:bg-zinc-900 selection:text-white dark:selection:bg-zinc-100 dark:selection:text-zinc-900">
      <NotesDashboard initialNotes={initialNotes} />
    </div>
  );
}
