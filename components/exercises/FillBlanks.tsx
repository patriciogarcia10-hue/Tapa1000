import React, { useState } from 'react';
import type { FillBlankItem } from '../../types';
import { Button } from '../ui/Button';
import { playSuccessChime } from '../../lib/soundEffects';

interface FillBlanksProps {
    data: FillBlankItem[];
    onComplete?: () => void;
}

export function FillBlanks({ data, onComplete }: FillBlanksProps) {
    const [vals, setVals] = useState<Record<number, string>>({});
    const [show, setShow] = useState(false);
    
    const calculateScore = () => {
        return data.reduce((acc, cur, i) => acc + (((vals[i] || '').toLowerCase().trim() === cur.ans.toLowerCase()) ? 1 : 0), 0);
    }
    
    const score = show ? calculateScore() : 0;

    const handleCheck = () => {
        setShow(true);
        const currentScore = calculateScore();
        if (currentScore === data.length && onComplete) {
            playSuccessChime();
            onComplete();
        }
    }

    return (
        <div className="grid gap-4">
            {data.map((row, i) => (
                <div key={i} className={`border rounded-xl p-3 grid md:grid-cols-[1fr_auto] gap-2 items-center ${show ? (((vals[i] || '').toLowerCase().trim() === row.ans.toLowerCase()) ? 'border-emerald-300 bg-emerald-50' : 'border-rose-300 bg-rose-50') : 'border-gray-200'}`}>
                    <span>{row.text}</span>
                    <input className="border rounded-xl px-3 py-2 w-36" placeholder="don't / doesn't" value={vals[i] || ''} onChange={e => setVals(v => ({ ...v, [i]: e.target.value }))} />
                </div>
            ))}
            <div className="flex items-center gap-3">
                <Button onClick={handleCheck}>Check</Button>
                {show && <span className="text-sm">Score: <strong>{score}</strong> / {data.length}</span>}
                {show && <Button variant="ghost" onClick={() => { setVals({}); setShow(false); }}>Reset</Button>}
            </div>
        </div>
    );
}
