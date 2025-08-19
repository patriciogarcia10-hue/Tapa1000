import React from 'react';

interface RowDraggableProps {
    idx: number;
    value: string;
    arr: string[];
    setArr: (a: string[]) => void;
    dragIdx: number | null;
    setDragIdx: (n: number | null) => void;
}

export function RowDraggable({ idx, value, arr, setArr, dragIdx, setDragIdx }: RowDraggableProps) {
    function move(to: number) {
        const from = dragIdx ?? idx;
        if (from === to) return;
        const tmp = [...arr];
        const [moved] = tmp.splice(from, 1);
        tmp.splice(to, 0, moved);
        setArr(tmp);
        setDragIdx(to);
    }
    
    function onDragStart() { setDragIdx(idx); }
    function onDragOver(e: React.DragEvent<HTMLDivElement>) { e.preventDefault(); if (dragIdx === null || dragIdx === idx) return; move(idx); }
    function onClick() { if (dragIdx === null) { setDragIdx(idx); } else { move(idx); setDragIdx(null); } }

    return (
        <div draggable onDragStart={onDragStart} onDragOver={onDragOver} onClick={onClick} className={`px-4 py-2 rounded-xl border bg-white hover:bg-gray-50 cursor-move select-none flex items-center justify-between ${dragIdx === idx ? 'ring-2 ring-indigo-400' : ''}`}>
            <span>{idx + 1}. {value}</span>
            <span className="flex gap-1">
                <button aria-label="Up" className="px-2 py-1 border rounded-lg" onClick={(e) => { e.stopPropagation(); move(Math.max(0, idx - 1)); }}>↑</button>
                <button aria-label="Down" className="px-2 py-1 border rounded-lg" onClick={(e) => { e.stopPropagation(); move(Math.min(arr.length - 1, idx + 1)); }}>↓</button>
            </span>
        </div>
    );
}
