import React, { useState, useEffect } from 'react';
import { shuffle } from '../../utils/shuffle';
import { Button } from '../ui/Button';
import { RowDraggable } from './RowDraggable';
import { playSuccessChime } from '../../lib/soundEffects';

interface OrderGameProps {
    steps: string[];
    onComplete?: () => void;
}

export function OrderGame({ steps, onComplete }: OrderGameProps) {
    const [arr, setArr] = useState(() => shuffle(steps));
    const [checked, setChecked] = useState(false);
    const [dragIdx, setDragIdx] = useState<number | null>(null);
    const correct = JSON.stringify(arr) === JSON.stringify(steps);

    useEffect(() => {
        if (checked && correct && onComplete) {
            playSuccessChime();
            onComplete();
        }
    }, [checked, correct, onComplete]);


    return (
        <div className="grid gap-3">
            <div className="flex flex-col gap-2">
                {arr.map((s, i) => <RowDraggable key={i} idx={i} value={s} arr={arr} setArr={setArr} dragIdx={dragIdx} setDragIdx={setDragIdx} />)}
            </div>
            <div className="flex items-center gap-3">
                <Button onClick={() => setChecked(true)}>Check</Button>
                {checked && <span className="text-sm">{correct ? '✅ Great job!' : '❌ Not yet. Hint: start with snow & ice.'}</span>}
                {checked && !correct && <Button variant="ghost" onClick={() => setArr(steps)}>Show answer</Button>}
                {checked && <Button variant="ghost" onClick={() => { setArr(shuffle(steps)); setChecked(false); setDragIdx(null);}}>Reset</Button>}
            </div>
        </div>
    );
}
