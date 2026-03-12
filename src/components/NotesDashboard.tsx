"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { Note } from "@/types/note";
import NoteCard from "./NoteCard";
import AddNote from "./AddNote";

export default function NotesDashboard({ initialNotes }: { initialNotes: Note[] }) {
    const [searchQuery, setSearchQuery] = useState("");
    const [notes, setNotes] = useState<Note[]>(initialNotes);

    const filteredNotes = notes.filter(
        (note) =>
            note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            note.description.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12 flex flex-col gap-8">
            <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pb-6 border-b border-zinc-200 dark:border-zinc-800">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
                        My Notes
                    </h1>
                    <p className="text-zinc-500 dark:text-zinc-400 mt-1">
                        Capture and organize your thoughts beautifully.
                    </p>
                </div>

                <div className="relative w-full md:w-auto min-w-[300px]">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-400" />
                    <input
                        type="text"
                        placeholder="Search notes..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-zinc-900 dark:focus:ring-zinc-300 transition-shadow"
                    />
                </div>
            </header>

            <main className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <aside className="lg:col-span-4 xl:col-span-3">
                    <div className="sticky top-8">
                        <AddNote />
                    </div>
                </aside>

                <div className="lg:col-span-8 xl:col-span-9 w-full">
                    {filteredNotes.length === 0 ? (
                        <div className="flex flex-col items-center justify-center py-20 px-4 text-center bg-white dark:bg-zinc-800/50 rounded-2xl border border-dashed border-zinc-300 dark:border-zinc-700">
                            <div className="w-16 h-16 mb-4 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center">
                                <Search className="w-8 h-8 text-zinc-400" />
                            </div>
                            <h3 className="text-lg font-medium text-zinc-900 dark:text-white mb-1">
                                No notes found
                            </h3>
                            <p className="text-zinc-500 dark:text-zinc-400">
                                {searchQuery
                                    ? "Try adjusting your search terms."
                                    : "Create your first note above to get started!"}
                            </p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6 auto-rows-max">
                            {filteredNotes.map((note) => (
                                <NoteCard key={note.id} note={note} />
                            ))}
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
