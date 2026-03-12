"use client";

import { useState } from "react";
import { format } from "date-fns";
import { Copy, Edit2, Trash2, Check, Loader2 } from "lucide-react";
import toast from "react-hot-toast";
import { Note } from "@/types/note";
import { useRouter } from "next/navigation";

export default function NoteCard({ note }: { note: Note }) {
    const [isEditing, setIsEditing] = useState(false);
    const [editTitle, setEditTitle] = useState(note.title);
    const [editDescription, setEditDescription] = useState(note.description);
    const [isSaving, setIsSaving] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);
    const [copied, setCopied] = useState(false);
    const router = useRouter();

    const handleCopy = () => {
        navigator.clipboard.writeText(`${note.title}\n\n${note.description}`);
        setCopied(true);
        toast.success("Copied to clipboard!");
        setTimeout(() => setCopied(false), 2000);
    };

    const handleDelete = async () => {
        if (!window.confirm("Are you sure you want to delete this note?")) return;

        setIsDeleting(true);
        try {
            const res = await fetch(`/api/notes/${note.id}`, {
                method: "DELETE",
            });

            if (!res.ok) {
                const errorData = await res.json();
                throw new Error(errorData.error || "Failed to delete note");
            }

            toast.success("Note deleted successfully");
            router.refresh();
        } catch (error: any) {
            toast.error(error.message || "An error occurred");
            setIsDeleting(false);
        }
    };

    const handleUpdate = async () => {
        if (!editTitle.trim() || !editDescription.trim()) {
            toast.error("Title and description are required");
            return;
        }

        setIsSaving(true);
        try {
            const res = await fetch(`/api/notes/${note.id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ title: editTitle, description: editDescription }),
            });

            if (!res.ok) {
                const errorData = await res.json();
                throw new Error(errorData.error || "Failed to update note");
            }

            toast.success("Note updated successfully");
            setIsEditing(false);
            router.refresh();
        } catch (error: any) {
            toast.error(error.message || "An error occurred");
        } finally {
            setIsSaving(false);
        }
    };

    if (isEditing) {
        return (
            <div className="bg-white dark:bg-zinc-800 p-6 rounded-2xl shadow-sm border border-amber-200 dark:border-amber-900/50 flex flex-col gap-4 w-full h-full relative group">
                <input
                    type="text"
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    className="w-full rounded-xl border border-zinc-200 dark:border-zinc-700 bg-transparent px-3 py-1.5 text-lg font-semibold placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-900 dark:focus:ring-zinc-300 transition-colors"
                />
                <textarea
                    value={editDescription}
                    onChange={(e) => setEditDescription(e.target.value)}
                    className="w-full flex-grow rounded-xl border border-zinc-200 dark:border-zinc-700 bg-transparent px-3 py-2 text-sm placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-900 dark:focus:ring-zinc-300 transition-colors min-h-[100px] resize-y"
                />

                <div className="flex justify-end gap-2 mt-auto pt-2">
                    <button
                        onClick={() => {
                            setIsEditing(false);
                            setEditTitle(note.title);
                            setEditDescription(note.description);
                        }}
                        className="px-3 py-1.5 text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleUpdate}
                        disabled={isSaving}
                        className="flex items-center gap-1.5 rounded-lg bg-zinc-900 dark:bg-zinc-100 px-3 py-1.5 text-sm font-medium text-white dark:text-zinc-900 hover:bg-zinc-800 dark:hover:bg-zinc-200 disabled:opacity-50 transition-colors"
                    >
                        {isSaving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : "Save"}
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-white dark:bg-zinc-800/80 p-6 rounded-2xl shadow-sm border border-zinc-200 dark:border-zinc-700/50 flex flex-col gap-3 w-full h-full relative group hover:shadow-md transition-all duration-300 hover:border-zinc-300 dark:hover:border-zinc-600">
            <div className="flex justify-between items-start gap-4">
                <h3 className="font-semibold text-lg text-zinc-900 dark:text-zinc-100 line-clamp-2 leading-tight">
                    {note.title}
                </h3>

                <div className="flex items-center gap-1 opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity bg-white dark:bg-zinc-800 rounded-lg p-1 shadow-sm border border-zinc-100 dark:border-zinc-700/50 absolute top-4 right-4 translate-x-2 -translate-y-2 lg:translate-x-0 lg:translate-y-0">
                    <button
                        onClick={handleCopy}
                        className="p-1.5 text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-700 rounded-md transition-colors"
                        title="Copy to clipboard"
                    >
                        {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                    </button>
                    <button
                        onClick={() => setIsEditing(true)}
                        className="p-1.5 text-zinc-500 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-md transition-colors"
                        title="Edit note"
                    >
                        <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                        onClick={handleDelete}
                        disabled={isDeleting}
                        className="p-1.5 text-zinc-500 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-md transition-colors"
                        title="Delete note"
                    >
                        {isDeleting ? <Loader2 className="w-4 h-4 animate-spin text-red-500" /> : <Trash2 className="w-4 h-4" />}
                    </button>
                </div>
            </div>

            <p className="text-zinc-600 dark:text-zinc-400 text-sm whitespace-pre-wrap flex-grow leading-relaxed line-clamp-6">
                {note.description}
            </p>

            <div className="mt-auto pt-4 flex items-center justify-between border-t border-zinc-100 dark:border-zinc-800">
                <span className="text-xs font-medium text-zinc-400 dark:text-zinc-500">
                    {format(new Date(note.created_at), "MMM d, yyyy • h:mm a")}
                </span>
            </div>
        </div>
    );
}
