import { useState} from "react";
import { api } from "../services/api";

export default function SummaryForm({ onCreated }: {onCreated: () => void}) {
    const [text, setText] = useState("");
    const [userId, setUserId] = useState("u1");

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault()
        await api.post("/summaries", { userId, text })
        setText("")
        onCreated()
    }

    return (
        <div className="mb-12">
            <form onSubmit={handleSubmit} className="mb-6">
                <textarea
                    value={text}
                    onChange={(e => setText(e.target.value))}
                    className="w-full p-2 border rounded mb-2"
                    placeholder="Paste your meeting notes..."
                    required
                />
                <button type="submit"
                        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                >
                 Summarize
                </button>
            </form>
        </div>
    )
}
