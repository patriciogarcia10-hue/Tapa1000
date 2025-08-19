import React, { useState, useMemo } from 'react';
import { Card } from '../../components/ui/Card';
import { Pill } from '../../components/ui/Pill';
import { ToggleTip } from '../../components/ui/ToggleTip';
import { Button } from '../../components/ui/Button';
import { TF } from '../../components/exercises/TF';
import { ADS_QUESTIONS, ADS_HINTS, ADS_TF_ITEMS } from '../../constants';
import { playSuccessChime } from '../../lib/soundEffects';

interface AdsUnitProps {
    onUnitComplete: () => void;
}

export function AdsUnit({ onUnitComplete }: AdsUnitProps) {
    const [answers, setAnswers] = useState<Record<number, string>>({});
    const [checked, setChecked] = useState(false);
    const [hintOpen, setHintOpen] = useState<Record<number, boolean>>({});

    const score = useMemo(() => {
        let s = 0;
        ADS_QUESTIONS.forEach((it, i) => {
            const v = (answers[i] || '').toLowerCase().trim();
            if (!v) return;
            if (i === 0 && v.includes('convince')) s++;
            if (i === 1 && ['tv', 'internet', 'magazines', 'billboards', 'radio', 'posters', 'newspapers', 'daily prophet', 'diagon alley'].some(k => v.includes(k))) s++;
            if (i === 2 && (v.includes('sell') || v.includes('persuade'))) s++;
            if (i === 3 && ['bright', 'big', 'slogan', 'celebr', 'discount', 'color', 'trick'].some(k => v.includes(k))) s++;
        });
        return s;
    }, [answers]);

    const handleCheck = () => {
        setChecked(true);
        if (score === ADS_QUESTIONS.length) {
            playSuccessChime();
            onUnitComplete();
        }
    }

    return (
        <div className="grid gap-6">
            <Card title="Concepto clave (Mundo mágico)">
                <p className="text-lg"><em>People create messages that have an effect on those who receive them.</em> → En el mundo mágico, los anuncios buscan <strong>convencer</strong> a brujas y magos de comprar (ej.: pósters en <strong>Diagon Alley</strong>, el <strong>Daily Prophet</strong>, vallas de <strong>Hogsmeade</strong>).</p>
                <div className="flex flex-wrap gap-2 mt-3">
                    {["moving pictures", "short films", "songs", "posters", "billboards", "magazines"].map(w => <Pill key={w}>{w}</Pill>)}
                </div>
                <ToggleTip label="técnicas típicas (con ejemplos mágicos)">
                    <ul className="list-disc pl-6">
                        <li><strong>Big letters</strong> & <strong>bright colors</strong> (carteles que se iluminan solos).</li>
                        <li><strong>Slogans & songs</strong> pegadizos (coros de ranas cantoras 🐸).</li>
                        <li><strong>Celebrities</strong> o <strong>cartoon characters</strong> (jugadores de <em>Quidditch</em> o duendes animados).</li>
                        <li><strong>Discount prices</strong> (2 varitas por 1 en Ollivanders… mentira 😅).</li>
                        <li><strong>Food tricks</strong>: glue para cereal, mashed potatoes por helado, cardboard en hamburgers.</li>
                    </ul>
                </ToggleTip>
            </Card>

            <Card title="Mini‑quiz rápido (escribe en inglés)">
                <div className="grid gap-4">
                    {ADS_QUESTIONS.map((it, i) => (
                        <div key={i} className="grid gap-1">
                            <label className="text-sm font-semibold">{i + 1}. {it.q}</label>
                            <div className="flex items-center gap-2">
                                <input
                                    className="border rounded-xl px-3 py-2 flex-1"
                                    placeholder={`Hint → ${ADS_HINTS[i]}`}
                                    value={answers[i] || ''}
                                    onChange={e => setAnswers(v => ({ ...v, [i]: e.target.value }))}
                                />
                                <Button variant="ghost" onClick={() => setHintOpen(v => ({ ...v, [i]: !v[i] }))}>{hintOpen[i] ? 'Hide hint' : 'Show hint'}</Button>
                            </div>
                            {hintOpen[i] && (
                                <div className="text-xs text-stone-700 bg-yellow-50 border border-yellow-200 rounded-lg px-3 py-2">💡 {ADS_HINTS[i]}</div>
                            )}
                        </div>
                    ))}
                    <div className="flex items-center gap-3">
                        <Button onClick={handleCheck}>Check</Button>
                        {checked && <span className="text-sm">Score: <strong>{score}</strong> / {ADS_QUESTIONS.length}</span>}
                        {checked && <Button variant="ghost" onClick={() => { setAnswers({}); setHintOpen({}); setChecked(false); }}>Reset</Button>}
                    </div>
                </div>
            </Card>

            <Card title="Verdadero / Falso (Hogsmeade edition)">
                <TF items={ADS_TF_ITEMS} onComplete={onUnitComplete} />
            </Card>
        </div>
    );
}
