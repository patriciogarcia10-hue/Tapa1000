import React, { useState } from 'react';
import type { FixItItem } from '../../types';
import { Button } from '../ui/Button';
import { playSuccessChime } from '../../lib/soundEffects';


interface FixItProps {
    items: FixItItem[];
    onComplete?: () => void;
}

export function FixIt({ items, onComplete }: FixItProps) {
    const [vals, setVals] = useState<Record<number, string>>({});
    const [show, setShow] = useState(false);
    
    const calculateScore = () => {
       return items.reduce((acc, cur, i) => acc + ((vals[i] || '').trim().toLowerCase() === cur.good.toLowerCase() ? 1 : 0), 0);
    }

    const score = show ? calculateScore() : 0;
    
    const handleCheck = () => {
        setShow(true);
        const currentScore = calculateScore();
        if (currentScore === items.length && onComplete) {
            playSuccessChime();
            onComplete();
        }
    }

    return (
        <div className="grid gap-4">
            {items.map((it, i) => (
                <div key={i} className={`border rounded-xl p-3 grid gap-2 ${show ? (((vals[i] || '').trim().toLowerCase() === it.good.toLowerCase()) ? 'border-emerald-300 bg-emerald-50' : 'border-rose-300 bg-rose-50') : 'border-gray-200'}`}>
                    <div className="text-sm text-stone-600">Incorrect: {it.bad}</div>
                    <input className="border rounded-xl px-3 py-2" placeholder="Write the correct sentence…" value={vals[i] || ''} onChange={e => setVals(v => ({ ...v, [i]: e.target.value }))} />
                </div>
            ))}
            <div className="flex items-center gap-3">
                <Button onClick={handleCheck}>Check</Button>
                {show && <span className="text-sm">Score: <strong>{score}</strong> / {items.length}</span>}
                {show && <Button variant="ghost" onClick={() => { setVals({}); setShow(false); }}>Reset</Button>}
            </div>
        </div>
    );
}
