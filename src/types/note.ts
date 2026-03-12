export interface Note {
    id: string;
    title: string;
    description: string;
    created_at: string;
}

export type NewNote = Omit<Note, 'id' | 'created_at'>;
