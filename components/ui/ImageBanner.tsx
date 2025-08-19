import React from 'react';

interface ImageBannerProps {
    src: string;
    alt: string;
}

export function ImageBanner({ src, alt }: ImageBannerProps) {
    return (
        <div className="w-full h-32 md:h-48 rounded-2xl overflow-hidden shadow-lg border-2 border-amber-200/50 mb-6">
            <img src={src} alt={alt} className="w-full h-full object-cover" />
        </div>
    );
}
