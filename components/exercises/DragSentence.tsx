import React, { useState, useEffect } from 'react';
import { shuffle } from '../../utils/shuffle';
import { Button } from '../ui/Button';
import { playSuccessChime } from '../../lib/soundEffects';

interface DragSentenceProps {
    pieces: string[];
    solution: string[];
    onComplete?: () => void;
}

export function DragSentence({ pieces, solution, onComplete }: DragSentenceProps) {
    const [arr, setArr] = useState(() => shuffle(pieces));
    const [drag, setDrag] = useState<number | null>(null);
    const [checked, setChecked] = useState(false);
    const right = JSON.stringify(arr) === JSON.stringify(solution);

    useEffect(() => {
        if (checked && right && onComplete) {
            playSuccessChime();
            onComplete();
        }
    }, [checked, right, onComplete]);

    function onDragStart(i: number) { setDrag(i); }
    function onDragOver(e: React.DragEvent<HTMLDivElement>, i: number) { e.preventDefault(); if (drag === null || drag === i) return; const tmp = [...arr]; const [moved] = tmp.splice(drag, 1); tmp.splice(i, 0, moved); setArr(tmp); setDrag(i); }

    function handleCheck() {
        setChecked(true);
    }

    return (
        <div className="grid gap-3">
            <div className="flex flex-wrap gap-2 border rounded-xl p-3 min-h-[64px] bg-white">
                {arr.map((w, i) => (
                    <div key={i} draggable onDragStart={() => onDragStart(i)} onDragOver={(e) => onDragOver(e, i)} className="px-3 py-1 rounded-xl border border-gray-200 bg-gray-50 cursor-move select-none">{w}</div>
                ))}
            </div>
            <div className="flex items-center gap-3">
                <Button onClick={handleCheck}>Check</Button>
                {checked && <span className="text-sm">{right ? '✅ Perfect!' : '❌ Try again'}</span>}
                {checked && !right && <Button variant="ghost" onClick={() => setArr(solution)}>Show answer</Button>}
                {checked && <Button variant="ghost" onClick={() => { setArr(shuffle(pieces)); setChecked(false); setDrag(null); }}>Reset</Button>}
            </div>
        </div>
    );
}
