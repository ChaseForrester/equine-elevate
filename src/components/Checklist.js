"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "equine-elevate-week-plan";

const items = [
    {
        id: "decide",
        title: "Decide the model",
        body: "Pure digital (merch + content) or hybrid (content that later feeds event services).",
    },
    {
        id: "research",
        title: "Spend 48 hours in one niche",
        body: "Etsy, Amazon Best Sellers, and Instagram equestrian accounts. Write down top products and the gaps.",
    },
    {
        id: "concepts",
        title: "Draft three product concepts or content pillars",
        body: "Specific enough to test. Not “horse stuff”. A breed, a discipline, or a beginner problem.",
    },
    {
        id: "accounts",
        title: "Stand up the store or the content accounts this week",
        body: "Shopify/Etsy/Payhip plus Printify, or one Instagram/YouTube account with a single angle.",
    },
    {
        id: "clarify",
        title: "Write the operating constraints",
        body: "Remote from Australia, US travel, or relocation? Capital available? Any existing horse exposure?",
    },
];

export default function Checklist() {
    const [done, setDone] = useState({});

    useEffect(() => {
        try {
            const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
            setDone(saved);
        } catch {
            setDone({});
        }
    }, []);

    const toggle = (id) => {
        setDone((current) => {
            const next = { ...current, [id]: !current[id] };
            localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
            return next;
        });
    };

    const complete = items.filter((item) => done[item.id]).length;

    return (
        <div className="checklist">
            <p className="checklist-progress">
                {complete} of {items.length} done — saved on this device
            </p>
            <ol className="checklist-list">
                {items.map((item, index) => (
                    <li key={item.id}>
                        <label className={done[item.id] ? "is-done" : undefined}>
                            <input
                                type="checkbox"
                                checked={Boolean(done[item.id])}
                                onChange={() => toggle(item.id)}
                            />
                            <span className="check-index">0{index + 1}</span>
                            <span>
                                <strong>{item.title}</strong>
                                <span className="check-body">{item.body}</span>
                            </span>
                        </label>
                    </li>
                ))}
            </ol>
        </div>
    );
}
