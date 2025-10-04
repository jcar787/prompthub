import { useEffect, useState } from "react";
import { api } from "../services/api";

interface Summary {
    id: number;
    userId: string;
    tlDr: string;
    actionItems: string[];
    sentiment: string;
}

export default function SummaryList({ refreshKey }: { refreshKey: number }) {
    const [summaries, setSummaries] = useState<Summary[]>([]);

    useEffect(() => {
        api.get<Summary[]>("/summaries").then((res) => setSummaries(res.data));
    }, [refreshKey])

    async function handleDelete(id: number) {
        await api.delete(`/summaries/${id}`);
        setSummaries((prev) => prev.filter((s) => s.id !== id))
    }

    async function handleUpdate(id: number, sentiment: string) {
        const res = await api.put(`/summaries/${id}`, { sentiment });
        setSummaries((prev) => prev.map((s) => (s.id === id ? res.data: s)))
    }

    return (
        <div className="space-y-4">
            {summaries.map((s) => (
                <div className="p-4 bg-white rounded shadow" key={s.id}>
                    <p className="font-semibold">{s.tlDr}</p>
                    <ul className="list-disc ml-5 text-sm">
                        {s.actionItems?.map((a, i) => (
                            <li key={i}>{a}</li>
                        ))}
                    </ul>
                    <div className="flex items-center justify-between mt-2">
                        <span className="text-xs italic">Sentiment: {s.sentiment}</span>
                        <div className="space-x-2">
                            <button className="px-2 py-1 text-xs bg-green-500 text-white rounded"
                                    onClick={() => handleUpdate(s.id, "positive")}>
                                Set Positive
                            </button>
                            <button className="px-2 py-1 text-xs bg-red-500 text-white rounded"
                                    onClick={() => handleDelete(s.id)}>
                                Delete
                            </button>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    )
}
