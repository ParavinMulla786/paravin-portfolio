import { useEffect, useState } from 'react';

export default function BackToTop() {
    const [show, setShow] = useState(false);
    useEffect(() => {
        const onScroll = () => setShow(window.scrollY > 600);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);
    if (!show) return null;
    return (
        <button type="button" className="back-to-top" aria-label="Back to top"
            onClick={() => document.getElementById('home')?.scrollIntoView({
                behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
                    ? 'auto'
                    : 'smooth'
            })}>
            <i className="bx bx-up-arrow-alt" aria-hidden="true" />
        </button>
    );
}
