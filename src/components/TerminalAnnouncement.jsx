
import { useEffect, useState } from 'react';
import './TerminalAnnouncement.css';

const TerminalAnnouncement = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        // Show announcement after 3 seconds
        const showTimer = setTimeout(() => {
            setIsVisible(true);
        }, 3000);

        // Hide announcement 10 seconds after showing
        const hideTimer = setTimeout(() => {
            setIsVisible(false);
        }, 13000);

        return () => {
            clearTimeout(showTimer);
            clearTimeout(hideTimer);
        };
    }, []);

    if (!isVisible) return null;

    return (
        <div
            className="terminal-announcement-container fade-in-up"
            role="status"
            aria-live="polite"
        >
            <div className="announcement-content">

                <i
                    className="bx bx-terminal announcement-icon"
                    aria-hidden="true"
                />

                <div className="announcement-text">
                    <p>Developer Shell is active!</p>

                    <span>
                        Press <code>Ctrl + `</code> to toggle
                    </span>
                </div>

                <button
                    type="button"
                    className="announcement-close"
                    onClick={() => setIsVisible(false)}
                    aria-label="Close announcement"
                >
                    <i className="bx bx-x" aria-hidden="true" />
                </button>

            </div>

            <div
                className="announcement-progress-bar"
                aria-hidden="true"
            />
        </div>
    );
};

export default TerminalAnnouncement;
