import React, { useState } from 'react';
import type { McqQuestion } from '../../types';
import { Button } from '../ui/Button';
import { playSuccessChime } from '../../lib/soundEffects';

interface MCQProps {
    questions: McqQuestion[];
    onComplete?: () => void;
}

export function MCQ({ questions, onComplete }: MCQProps) {
    const [sel, setSel] = useState<Record<number, number | undefined>>({});
    const [show, setShow] = useState(false);
    
    const calculateScore = () => {
        return questions.reduce((acc, cur, i) => acc + ((sel[i] === cur.a) ? 1 : 0), 0);
    }

    const score = show ? calculateScore() : 0;

    const handleCheck = () => {
        setShow(true);
        const currentScore = calculateScore();
        if (currentScore === questions.length && onComplete) {
            playSuccessChime();
            onComplete();
        }
    };

    return (
        <div className="grid gap-4">
            {questions.map((it, i) => (
                <div key={i} className={`border rounded-xl p-3 ${show ? (sel[i] === it.a ? 'border-emerald-300 bg-emerald-50' : 'border-rose-300 bg-rose-50') : 'border-gray-200'}`}>
                    <p className="font-medium mb-2">{i + 1}. {it.q}</p>
                    <div className="flex flex-wrap gap-2">
                        {it.options.map((op, idx) => (
                            <button key={idx} onClick={() => setSel(v => ({ ...v, [i]: idx }))} className={`px-3 py-1 rounded-xl border ${sel[i] === idx ? 'bg-indigo-700 text-white border-indigo-700' : 'bg-white hover:bg-gray-50 border-gray-200'}`}>{op}</button>
                        ))}
                    </div>
                </div>
            ))}
            <div className="flex items-center gap-3">
                <Button onClick={handleCheck}>Check</Button>
                {show && <span className="text-sm">Score: <strong>{score}</strong> / {questions.length}</span>}
                {show && <Button variant="ghost" onClick={() => { setSel({}); setShow(false); }}>Reset</Button>}
            </div>
        </div>
    );
}
