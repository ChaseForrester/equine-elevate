"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "equine-elevate-notes";

const fields = [
    {
        id: "base",
        label: "Where are you operating from?",
        placeholder: "Fully remote from Australia, US travel, or relocation…",
    },
    {
        id: "capital",
        label: "Capital available to start",
        placeholder: "Be honest. Digital can start under a few hundred dollars.",
    },
    {
        id: "horse",
        label: "Existing horse exposure",
        placeholder: "None, rider, barn work, family horses, show experience…",
    },
    {
        id: "niche",
        label: "Niche you will test first",
        placeholder: "Trail riding, Paint owners, beginner care, barn humour…",
    },
];

export default function Notes() {
    const [values, setValues] = useState({
        base: "",
        capital: "",
        horse: "",
        niche: "",
    });
    const [saved, setSaved] = useState(false);

    useEffect(() => {
        try {
            const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
            setValues((current) => ({ ...current, ...stored }));
        } catch {
            /* ignore broken local data */
        }
    }, []);

    const onChange = (id, value) => {
        setValues((current) => {
            const next = { ...current, [id]: value };
            localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
            return next;
        });
        setSaved(true);
    };

    return (
        <form className="notes-form" onSubmit={(event) => event.preventDefault()}>
            {fields.map((field) => (
                <label key={field.id} className="field">
                    <span>{field.label}</span>
                    <textarea
                        rows={3}
                        value={values[field.id]}
                        placeholder={field.placeholder}
                        onChange={(event) => onChange(field.id, event.target.value)}
                    />
                </label>
            ))}
            <p className="notes-hint">
                {saved
                    ? "Saved on this device only. Nothing is sent to a server."
                    : "These notes stay in your browser. Use them to keep the plan honest."}
            </p>
        </form>
    );
}
