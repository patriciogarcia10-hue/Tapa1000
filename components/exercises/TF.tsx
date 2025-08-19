import React, { useState } from 'react';
import type { TfItem } from '../../types';
import { Button } from '../ui/Button';
import { playSuccessChime } from '../../lib/soundEffects';

interface TFProps {
    items: TfItem[];
    onComplete?: () => void;
}

export function TF({ items, onComplete }: TFProps) {
    const [answers, setAnswers] = useState<Record<number, boolean | undefined>>({});
    const [show, setShow] = useState(false);

    const calculateScore = () => {
        return items.reduce((acc, cur, i) => acc + ((answers[i] === cur.ok) ? 1 : 0), 0);
    }
    
    const correct = show ? calculateScore() : 0;

    const handleCheck = () => {
        setShow(true);
        const currentScore = calculateScore();
        if (currentScore === items.length && onComplete) {
            playSuccessChime();
            onComplete();
        }
    }

    function selCls(i: number, val: boolean) {
        const isSel = answers[i] === val;
        const base = 'px-4 py-2 rounded-xl text-sm font-semibold border transition';
        if (isSel) {
            return `${base} bg-indigo-700 text-white border-indigo-700`;
        }
        return `${base} bg-white hover:bg-gray-50 border-gray-200`;
    }

    return (
        <div className="grid gap-3">
            {items.map((it, i) => (
                <div key={i} className={`flex flex-col md:flex-row md:items-center md:justify-between gap-2 border rounded-xl p-3 ${show ? (answers[i] === it.ok ? 'border-emerald-300 bg-emerald-50' : 'border-rose-300 bg-rose-50') : 'border-gray-200'}`}>
                    <p className="m-0">{i + 1}. {it.t}</p>
                    <div className="flex gap-2">
                        <button className={selCls(i, true)} onClick={() => setAnswers(v => ({ ...v, [i]: true }))}>True</button>
                        <button className={selCls(i, false)} onClick={() => setAnswers(v => ({ ...v, [i]: false }))}>False</button>
                    </div>
                </div>
            ))}
            <div className="flex items-center gap-3">
                <Button onClick={handleCheck}>Check</Button>
                {show && <span className="text-sm">Score: <strong>{correct}</strong> / {items.length}</span>}
                {show && <Button variant="ghost" onClick={() => { setAnswers({}); setShow(false); }}>Reset</Button>}
            </div>
        </div>
    );
}
