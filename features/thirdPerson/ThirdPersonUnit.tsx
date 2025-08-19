import React from 'react';
import { Card } from '../../components/ui/Card';
import { MCQ } from '../../components/exercises/MCQ';
import { FixIt } from '../../components/exercises/FixIt';
import { THIRD_PERSON_MCQ, THIRD_PERSON_FIXIT } from '../../constants';

interface ThirdPersonUnitProps {
    onUnitComplete: () => void;
}

export function ThirdPersonUnit({ onUnitComplete }: ThirdPersonUnitProps) {
    return (
        <div className="grid gap-6">
            <Card title="Reglas rápidas">
                <ul className="list-disc pl-6">
                    <li>En general agrega <strong>-s</strong>: <em>buy → buys</em></li>
                    <li>Termina en -sh, -ch, -s, -x, -o → agrega <strong>-es</strong>: <em>wash → washes</em>, <em>go → goes</em>, <em>do → does</em></li>
                    <li>Consonante + y → <strong>y → i + es</strong>: <em>study → studies</em>, <em>cry → cries</em></li>
                </ul>
            </Card>

            <Card title="Conjuga al 3rd person (elige)">
                <MCQ questions={THIRD_PERSON_MCQ} onComplete={onUnitComplete} />
            </Card>

            <Card title="Corrige la oración (escribe la forma correcta)">
                <FixIt items={THIRD_PERSON_FIXIT} onComplete={onUnitComplete} />
            </Card>
        </div>
    );
}
