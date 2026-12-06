
import { useEffect, useRef } from 'react';
import './RollingSquare.css';

const RollingSquare = () => {
    const containerRef = useRef(null);
    const squareRef = useRef(null);

    useEffect(() => {
        const container = containerRef.current;
        const square = squareRef.current;

        if (!container || !square) return;

        const reducedMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        );

        let animationFrame = null;

        const updateSquare = () => {
            const currentScroll = window.scrollY;
            const shouldShow = currentScroll > window.innerHeight * 0.7;

            container.classList.toggle('visible', shouldShow);

            if (!reducedMotion.matches) {
                const rotation = (currentScroll * 0.2) % 360;
                square.style.transform = `rotate(${rotation}deg)`;
            }

            animationFrame = null;
        };

        const handleScroll = () => {
            if (animationFrame !== null) return;

            animationFrame = window.requestAnimationFrame(updateSquare);
        };

        const handleMotionChange = () => {
            if (reducedMotion.matches) {
                square.style.transform = 'none';
            } else {
                handleScroll();
            }
        };

        window.addEventListener('scroll', handleScroll, {
            passive: true,
        });

        window.addEventListener('resize', handleScroll);

        reducedMotion.addEventListener('change', handleMotionChange);

        // Initial visibility and rotation check
        updateSquare();

        return () => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('resize', handleScroll);

            reducedMotion.removeEventListener(
                'change',
                handleMotionChange
            );

            if (animationFrame !== null) {
                window.cancelAnimationFrame(animationFrame);
            }
        };
    }, []);

    return (
        <div
            ref={containerRef}
            className="rolling-square-container"
            aria-hidden="true"
        >
            <div
                ref={squareRef}
                className="rolling-square"
            />
        </div>
    );
};

export default RollingSquare;
