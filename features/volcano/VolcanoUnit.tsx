import React from 'react';
import { Card } from '../../components/ui/Card';
import { Flashcards } from '../../components/exercises/Flashcards';
import { OrderGame } from '../../components/exercises/OrderGame';
import { TF } from '../../components/exercises/TF';
import { MCQ } from '../../components/exercises/MCQ';
import { VOLCANO_VOCAB, VOLCANO_ORDER_STEPS, VOLCANO_TF_ITEMS, VOLCANO_MCQ } from '../../constants';

interface VolcanoUnitProps {
    onUnitComplete: () => void;
}

export function VolcanoUnit({ onUnitComplete }: VolcanoUnitProps) {
    return (
        <div className="grid gap-6">
            <Card title="Idea clave">
                <p><em>Changes in the physical world affect living beings.</em> Los volcanes son fenómenos naturales que cambian el ambiente.</p>
            </Card>

            <Card title="Flashcards: vocabulario del volcán">
                <Flashcards pairs={VOLCANO_VOCAB} />
            </Card>

            <Card title="Secuencia: etapas de una erupción (ordena)">
                <OrderGame steps={VOLCANO_ORDER_STEPS} onComplete={onUnitComplete} />
            </Card>

            <Card title="Verdadero / Falso — vivir cerca de volcanes">
                <TF items={VOLCANO_TF_ITEMS} onComplete={onUnitComplete} />
            </Card>

            <Card title="Tipos de volcanes (elige)">
                <MCQ questions={VOLCANO_MCQ} onComplete={onUnitComplete} />
            </Card>

            <Card title="Bonus curiosidades">
                <ul className="list-disc pl-6">
                    <li>Mauna Kea (Hawái) es un volcán submarino de ~10,200 m desde el fondo del mar.</li>
                    <li>En otros mundos: Io (luna de Júpiter) y Marte tienen volcanes; <strong>Olympus Mons</strong> mide ~27 km más que el Everest.</li>
                </ul>
            </Card>
        </div>
    );
}
