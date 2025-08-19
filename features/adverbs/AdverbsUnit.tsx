import React, { useState, useEffect } from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { RowDraggable } from '../../components/exercises/RowDraggable';
import { MCQ } from '../../components/exercises/MCQ';
import { shuffle } from '../../utils/shuffle';
import { ADVERBS_ORDER, ADVERBS_MCQ } from '../../constants';
import { playSuccessChime } from '../../lib/soundEffects';

interface AdverbsUnitProps {
    onUnitComplete: () => void;
}

export function AdverbsUnit({ onUnitComplete }: AdverbsUnitProps) {
    const [arr, setArr] = useState(() => shuffle(ADVERBS_ORDER));
    const [checked, setChecked] = useState(false);
    const [dragIdx, setDragIdx] = useState<number | null>(null);

    const isOrderCorrect = JSON.stringify(arr) === JSON.stringify(ADVERBS_ORDER);

    useEffect(() => {
        if (checked && isOrderCorrect) {
            playSuccessChime();
            onUnitComplete();
        }
    }, [checked, isOrderCorrect, onUnitComplete]);


    return (
        <div className="grid gap-6">
            <Card title="Regla de posición">
                <ul className="list-disc pl-6">
                    <li>Con la mayoría de los verbos, el adverbio va <strong>antes</strong> del verbo: <em>Harry usually studies in the library.</em></li>
                    <li>Con <strong>am/is/are</strong>, el adverbio va <strong>después</strong> del verbo: <em>Ron is always hungry.</em></li>
                </ul>
            </Card>

            <Card title="Ordena de mayor a menor frecuencia (arrastra / toca)">
                <div className="flex flex-col gap-2">
                    {arr.map((w, i) => (
                        <RowDraggable key={w} idx={i} value={w} arr={arr} setArr={setArr} dragIdx={dragIdx} setDragIdx={setDragIdx} />
                    ))}
                </div>
                <div className="mt-3 flex items-center gap-3">
                    <Button onClick={() => setChecked(true)}>Check</Button>
                    {checked && <span className="text-sm">{isOrderCorrect ? '✅ Correct order!' : '❌ Try again (tip: Always → Never)'}</span>}
                    {checked && <Button variant="ghost" onClick={() => setArr(ADVERBS_ORDER)}>Show answer</Button>}
                    {checked && <Button variant="ghost" onClick={() => { setArr(shuffle(ADVERBS_ORDER)); setChecked(false); setDragIdx(null); }}>Reset</Button>}
                </div>
            </Card>

            <Card title="Elige la ubicación correcta del adverbio">
                <MCQ questions={ADVERBS_MCQ} onComplete={onUnitComplete} />
            </Card>
        </div>
    );
}
