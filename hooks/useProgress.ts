import { useState, useEffect, useCallback } from 'react';
import type { Progress, TabKey } from '../types';

const PROGRESS_KEY = 'hogwarts-progress';

export function useProgress() {
    const [progress, setProgress] = useState<Progress>({});

    useEffect(() => {
        try {
            const savedProgress = localStorage.getItem(PROGRESS_KEY);
            if (savedProgress) {
                setProgress(JSON.parse(savedProgress));
            }
        } catch (error) {
            console.error("Failed to load progress from localStorage", error);
        }
    }, []);

    const updateProgress = useCallback((newProgress: Progress) => {
        try {
            localStorage.setItem(PROGRESS_KEY, JSON.stringify(newProgress));
            setProgress(newProgress);
        } catch (error) {
            console.error("Failed to save progress to localStorage", error);
        }
    }, []);

    const completeUnit = useCallback((unitKey: TabKey) => {
        setProgress(currentProgress => {
            if (currentProgress[unitKey]) {
                return currentProgress; // Already completed
            }
            const newProgress = { ...currentProgress, [unitKey]: true };
            try {
                 localStorage.setItem(PROGRESS_KEY, JSON.stringify(newProgress));
            } catch (error) {
                console.error("Failed to save progress to localStorage", error);
            }
            return newProgress;
        });
    }, []);

    const resetProgress = useCallback(() => {
        updateProgress({});
    }, [updateProgress]);

    return { progress, completeUnit, resetProgress };
}
