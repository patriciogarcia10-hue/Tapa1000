import React from 'react';
import { Button } from '../../components/ui/Button';
import { WANDS } from '../../constants';
import type { Progress } from '../../types';

interface RewardsGalleryProps {
    isOpen: boolean;
    onClose: () => void;
    progress: Progress;
    onReset: () => void;
}

export function RewardsGallery({ isOpen, onClose, progress, onReset }: RewardsGalleryProps) {
    if (!isOpen) return null;

    const unlockedCount = Object.values(progress).filter(Boolean).length;

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={onClose}>
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 md:p-8" onClick={(e) => e.stopPropagation()}>
                <div className="flex justify-between items-start mb-4">
                    <div>
                        <h2 className="text-2xl font-bold">Wand Collection</h2>
                        <p className="text-stone-600">Master topics to unlock wands. You've collected {unlockedCount} of {WANDS.length}.</p>
                    </div>
                    <Button variant="ghost" onClick={onClose}>Close</Button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                    {WANDS.map(wand => {
                        const isUnlocked = !!progress[wand.id];
                        return (
                            <div key={wand.id} className={`p-3 rounded-xl border-2 text-center transition ${isUnlocked ? 'border-amber-400 bg-amber-50' : 'border-gray-200 bg-gray-50'}`}>
                                <img
                                    src={wand.imageUrl}
                                    alt={wand.name}
                                    className={`mx-auto h-48 object-contain transition duration-500 ${isUnlocked ? 'grayscale-0' : 'grayscale opacity-60'}`}
                                />
                                <h3 className="text-sm font-bold mt-2">{isUnlocked ? wand.name : 'Locked'}</h3>
                                {isUnlocked && <p className="text-xs text-stone-500">{wand.description}</p>}
                            </div>
                        );
                    })}
                </div>
                 <div className="mt-6 text-center">
                    <Button variant="danger" onClick={() => {
                        if (window.confirm("Are you sure you want to reset your wand collection? This cannot be undone.")) {
                            onReset();
                        }
                    }}>Reset Progress</Button>
                </div>
            </div>
        </div>
    );
}
