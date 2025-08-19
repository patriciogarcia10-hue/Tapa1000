let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
    if (audioCtx && audioCtx.state !== 'closed') {
        return audioCtx;
    }
    try {
        audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
        return audioCtx;
    } catch (e) {
        console.error("Web Audio API is not supported in this browser");
        return null;
    }
}

/**
 * Plays a simple, magical-sounding chime using the Web Audio API.
 */
export function playSuccessChime() {
    const ctx = getAudioContext();
    if (!ctx) return;

    // To prevent issues with audio starting without user interaction
    if (ctx.state === 'suspended') {
        ctx.resume();
    }

    const masterGain = ctx.createGain();
    masterGain.gain.value = 0.3;
    masterGain.connect(ctx.destination);

    const notes = [72, 76, 79, 84]; // MIDI notes for a C major arpeggio
    const toFreq = (m: number) => 440 * Math.pow(2, (m - 69) / 12);
    const now = ctx.currentTime;

    notes.forEach((note, i) => {
        const osc = ctx.createOscillator();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(toFreq(note), now);

        const gainNode = ctx.createGain();
        gainNode.gain.setValueAtTime(0, now);
        gainNode.gain.linearRampToValueAtTime(0.5, now + i * 0.1 + 0.05);
        gainNode.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.1 + 0.4);

        osc.connect(gainNode);
        gainNode.connect(masterGain);

        osc.start(now + i * 0.1);
        osc.stop(now + i * 0.1 + 0.5);
    });
}
