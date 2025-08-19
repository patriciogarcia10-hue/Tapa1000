import React, { useState } from 'react';
import type { VocabPair } from '../../types';
import { Button } from '../ui/Button';

interface FlashcardsProps {
    pairs: VocabPair[];
}

export function Flashcards({ pairs }: FlashcardsProps) {
    const [idx, setIdx] = useState(0);
    const [show, setShow] = useState(false);
    const cur = pairs[idx];

    return (
        <div className="grid md:grid-cols-[1fr_auto] gap-3 items-center">
            <div className="rounded-2xl border border-amber-200 p-8 text-center bg-gradient-to-br from-amber-50 to-yellow-50">
                <div className="text-sm text-stone-500">English</div>
                <div className="text-3xl font-extrabold">{cur.en}</div>
                {show && <div className="mt-4 text-stone-700"><div className="text-sm text-stone-500">Español</div><div className="text-xl font-semibold">{cur.es}</div></div>}
            </div>
            <div className="flex md:flex-col gap-2">
                <Button variant="ghost" onClick={() => setShow(s => !s)}>{show ? 'Ocultar' : 'Mostrar traducción'}</Button>
                <Button onClick={() => { setIdx((idx + 1) % pairs.length); setShow(false); }}>Siguiente</Button>
            </div>
        </div>
    );
}
