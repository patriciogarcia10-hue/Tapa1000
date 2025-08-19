import React from 'react';
import { Card } from '../../components/ui/Card';
import { Pill } from '../../components/ui/Pill';
import { MCQ } from '../../components/exercises/MCQ';
import { FillBlanks } from '../../components/exercises/FillBlanks';
import { DragSentence } from '../../components/exercises/DragSentence';
import { PRESENT_SIMPLE_MCQ, PRESENT_SIMPLE_FILL, PRESENT_SIMPLE_DRAG_PIECES, PRESENT_SIMPLE_DRAG_SOLUTION } from '../../constants';

interface PresentSimpleUnitProps {
    onUnitComplete: () => void;
}

export function PresentSimpleUnit({ onUnitComplete }: PresentSimpleUnitProps) {
    return (
        <div className="grid gap-6">
            <Card title="Concepto clave">
                <p><strong>Present Simple</strong> se usa para rutinas y hábitos. <em>Positive + Time expressions</em>.</p>
                <div className="flex flex-wrap gap-2 mt-2">
                    {["every day", "on Sundays", "in the afternoon", "every Saturday"].map(w => <Pill key={w}>{w}</Pill>)}
                </div>
            </Card>

            <Card title="Forma afirmativa: elige la opción correcta">
                <MCQ questions={PRESENT_SIMPLE_MCQ} onComplete={onUnitComplete} />
            </Card>

            <Card title="Forma negativa: completá con don't / doesn't + verbo">
                <FillBlanks data={PRESENT_SIMPLE_FILL} onComplete={onUnitComplete} />
            </Card>

            <Card title="Construí la oración (arrastrar y soltar)">
                <DragSentence
                    pieces={PRESENT_SIMPLE_DRAG_PIECES}
                    solution={PRESENT_SIMPLE_DRAG_SOLUTION}
                    onComplete={onUnitComplete}
                />
            </Card>
        </div>
    );
}
