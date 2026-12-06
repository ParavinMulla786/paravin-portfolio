
import { useEffect, useState } from 'react';
import './CustomCursor.css';

const CustomCursor = () => {
    const [position, setPosition] = useState({ x: -100, y: -100 });
    const [isHovered, setIsHovered] = useState(false);
    const [isHidden, setIsHidden] = useState(false);

    useEffect(() => {
        // Enable custom cursor only on desktop devices
        const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');

        if (!pointerQuery.matches) return;

        const handleMouseMove = (e) => {
            setPosition({
                x: e.clientX,
                y: e.clientY
            });
        };

        const handleMouseOver = (e) => {
            setIsHovered(
                Boolean(e.target.closest('a, button, [role="button"]'))
            );
        };

        const handleMouseOut = (e) => {
            const nextTarget = e.relatedTarget;

            setIsHovered(
                Boolean(nextTarget?.closest?.('a, button, [role="button"]'))
            );
        };

        const handleMouseEnter = () => setIsHidden(false);
        const handleMouseLeave = () => setIsHidden(true);

        window.addEventListener('mousemove', handleMouseMove);
        document.addEventListener('mouseover', handleMouseOver);
        document.addEventListener('mouseout', handleMouseOut);
        document.addEventListener('mouseenter', handleMouseEnter);
        document.addEventListener('mouseleave', handleMouseLeave);

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseover', handleMouseOver);
            document.removeEventListener('mouseout', handleMouseOut);
            document.removeEventListener('mouseenter', handleMouseEnter);
            document.removeEventListener('mouseleave', handleMouseLeave);
        };
    }, []);

    return (
        <div
            className={`custom-cursor ${isHovered ? 'hovered' : ''} ${isHidden ? 'hidden' : ''}`}
            style={{
                left: `${position.x}px`,
                top: `${position.y}px`
            }}
            aria-hidden="true"
        >
            <div className="cursor-dot" />
            <div className="cursor-ring" />
        </div>
    );
};

export default CustomCursor;
