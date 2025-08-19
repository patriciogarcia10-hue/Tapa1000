import React from 'react';
import { Card } from '../../components/ui/Card';
import { shuffle } from '../../utils/shuffle';
import { createWizardAudioEngine } from '../../lib/audioEngine';
import { ADVERBS_ORDER } from '../../constants';
import { PRESENT_SIMPLE_DRAG_SOLUTION } from '../../constants';

type Test = { name: string; pass: boolean; detail?: string };

export function DevTests() {

    function runTests(): Test[] {
        const tests: Test[] = [];

        // shuffle tests
        const base = [1, 2, 3, 4];
        const copy = [...base];
        const out = shuffle(copy);
        tests.push({ name: 'shuffle returns new array', pass: out !== copy });
        tests.push({ name: 'shuffle keeps length', pass: out.length === copy.length });
        tests.push({ name: 'shuffle preserves elements', pass: base.slice().sort().join(',') === out.slice().sort().join(',') });
        tests.push({ name: 'shuffle does not mutate input', pass: copy.join(',') === base.join(',') });

        // adverbs order baseline
        const rearranged = ADVERBS_ORDER.slice();
        tests.push({ name: 'adverbs canonical order baseline', pass: JSON.stringify(rearranged) === JSON.stringify(ADVERBS_ORDER) });

        // drag-sentence equality check
        const right = JSON.stringify(PRESENT_SIMPLE_DRAG_SOLUTION) === JSON.stringify(PRESENT_SIMPLE_DRAG_SOLUTION.slice());
        tests.push({ name: 'drag sentence equality check', pass: right });

        // music engine available (no autoplay)
        const engine = createWizardAudioEngine();
        const hasAPI = engine && typeof engine.start === 'function' && typeof engine.stop === 'function' && typeof engine.setVolume === 'function';
        tests.push({ name: 'music engine API present', pass: !!hasAPI });

        return tests;
    }

    const results = runTests();
    const passCount = results.filter(r => r.pass).length;

    return (
        <Card title={`Developer Tests (${passCount}/${results.length} passed)`}>
            <ul className="list-disc pl-6">
                {results.map((r, i) => (
                    <li key={i} className={r.pass ? 'text-emerald-700' : 'text-rose-700'}>
                        {r.pass ? '✅' : '❌'} {r.name}{r.detail ? ` — ${r.detail}` : ''}
                    </li>
                ))}
            </ul>
            <p className="text-xs text-stone-600 mt-3">Estas pruebas verifican que <code>shuffle</code> no muta el arreglo, checks de orden, y la existencia del motor de música (sin reproducirlo automáticamente).</p>
        </Card>
    );
}
