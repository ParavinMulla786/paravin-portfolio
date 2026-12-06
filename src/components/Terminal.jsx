
import { useState, useRef, useEffect } from 'react';
import './Terminal.css';

const INITIAL_HISTORY = [
    "Welcome to Paravin's Shell (v1.0.0)",
    "MERN Stack Developer | Type 'help' to see available commands.",
];

const SECTION_NAMES = ['home', 'projects', 'skills', 'about', 'contact'];

const COMMANDS = {
    help: "Available: about, skills, projects, contact, resume, clear, cd [section], whoami, ls, kill, exit",

    about: "I'm Paravin Mulla, a Computer Science graduate and MERN Stack Developer from Pune, India.",

    skills: 'React.js, JavaScript, Redux Toolkit, Node.js, Express.js, MongoDB, MySQL, Java, REST APIs, Git, GitHub, Postman.',

    projects: 'Featured: EduLearn LMS, Multi-Vendor E-Commerce, Smart e-Waste Collection & Management.',

    whoami: 'Paravin Mulla | MERN Stack Developer | CSE Graduate | Open to Opportunities.',

    contact: 'Email: paravinmulla2004@gmail.com | GitHub: ParavinMulla786 | LinkedIn: paravin-mulla-bb2abb2b7',

    resume: 'Opening resume.pdf...',

    clear: 'clear',
    kill: 'kill',
    exit: 'kill',
};

const Terminal = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isMinimized, setIsMinimized] = useState(false);
    const [history, setHistory] = useState(INITIAL_HISTORY);
    const [input, setInput] = useState('');
    const [pendingAction, setPendingAction] = useState(null);

    const [position, setPosition] = useState({
        x: Math.max(10, window.innerWidth - 370),
        y: Math.max(10, window.innerHeight - 280),
    });

    const terminalRef = useRef(null);
    const historyRef = useRef(null);
    const inputRef = useRef(null);

    const isDragging = useRef(false);
    const dragOffset = useRef({ x: 0, y: 0 });

    // --------------------------------------
    // HISTORY HELPER
    // --------------------------------------

    const addHistory = (lines) => {
        setHistory((previous) => [...previous, ...lines]);
    };

    // --------------------------------------
    // CLOSE TERMINAL
    // --------------------------------------

    const closeTerminal = () => {
        setIsOpen(false);
        setIsMinimized(false);
        setInput('');
        setPendingAction(null);
        isDragging.current = false;
    };

    // --------------------------------------
    // NAVIGATE TO PAGE SECTION
    // --------------------------------------

    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId);

        if (!element) return false;

        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
        });

        return true;
    };

    // --------------------------------------
    // COMMAND HANDLER
    // --------------------------------------

    const handleCommand = (event) => {
        if (event.key !== 'Enter') return;

        const originalInput = input.trim();
        const rawInput = originalInput.toLowerCase();

        if (!rawInput) return;

        const parts = rawInput.split(/\s+/);
        const cmd = parts[0];
        const arg = parts[1];

        // Handle pending confirmation
        if (pendingAction) {
            if (['y', 'yes'].includes(rawInput)) {
                const section = pendingAction;
                setPendingAction(null);
                setInput('');

                const success = scrollToSection(section);

                addHistory([
                    `> ${originalInput}`,
                    success
                        ? `Navigating to ${section}...`
                        : `Section not found: ${section}`,
                ]);

                return;
            }

            if (['n', 'no'].includes(rawInput)) {
                setPendingAction(null);
                setInput('');

                addHistory([
                    `> ${originalInput}`,
                    'Action cancelled.',
                ]);

                return;
            }

            setPendingAction(null);
        }

        // Clear history
        if (cmd === 'clear') {
            setHistory([]);
            setInput('');
            return;
        }

        // Close terminal
        if (cmd === 'kill' || cmd === 'exit') {
            addHistory([`> ${originalInput}`, 'Closing terminal...']);
            setInput('');
            closeTerminal();
            return;
        }

        let response =
            COMMANDS[cmd] ||
            `Command not found: ${cmd}. Type 'help' for assistance.`;

        // List commands
        if (cmd === 'ls') {
            if (arg === 'skills') {
                response =
                    'Skills: React, JavaScript, Node.js, Express, MongoDB, MySQL, Java. Go to skills section? (y/n)';
                setPendingAction('skills');
            } else if (arg === 'projects') {
                response =
                    'Projects: EduLearn LMS, Multi-Vendor E-Commerce, Smart e-Waste Management. Go to projects section? (y/n)';
                setPendingAction('projects');
            } else {
                response = 'Usage: ls [skills|projects]';
            }
        }

        // Navigate commands
        if (cmd === 'cd') {
            if (!arg) {
                response =
                    `Usage: cd [${SECTION_NAMES.join('|')}]`;
            } else if (!SECTION_NAMES.includes(arg)) {
                response =
                    `Unknown section: ${arg}. Available: ${SECTION_NAMES.join(', ')}`;
            } else if (scrollToSection(arg)) {
                response = `Navigating to ${arg}...`;
            } else {
                response = `Section "${arg}" was not found on this page.`;
            }
        }

        // Resume command
        if (cmd === 'resume') {
            window.open(
                '/resume.pdf',
                '_blank',
                'noopener,noreferrer'
            );
        }

        addHistory([
            `> ${originalInput}`,
            response,
        ]);

        setInput('');
    };

    // --------------------------------------
    // AUTO-SCROLL HISTORY
    // --------------------------------------

    useEffect(() => {
        if (historyRef.current) {
            historyRef.current.scrollTop =
                historyRef.current.scrollHeight;
        }
    }, [history]);

    // --------------------------------------
    // FOCUS INPUT WHEN OPENED
    // --------------------------------------

    useEffect(() => {
        if (isOpen && !isMinimized) {
            inputRef.current?.focus();
        }
    }, [isOpen, isMinimized]);

    // --------------------------------------
    // KEYBOARD SHORTCUT
    // Ctrl + `
    // --------------------------------------

    useEffect(() => {
        const handleShortcut = (event) => {
            if (event.ctrlKey && event.key === '`') {
                event.preventDefault();

                setIsOpen((previous) => !previous);
                setIsMinimized(false);
                setPendingAction(null);
            }

            if (event.key === 'Escape' && isOpen) {
                closeTerminal();
            }
        };

        window.addEventListener('keydown', handleShortcut);

        return () => {
            window.removeEventListener('keydown', handleShortcut);
        };
    }, [isOpen]);

    // --------------------------------------
    // DRAG TERMINAL
    // --------------------------------------

    const handlePointerDown = (event) => {
        if (event.target.closest('button')) return;

        isDragging.current = true;

        dragOffset.current = {
            x: event.clientX - position.x,
            y: event.clientY - position.y,
        };
    };

    useEffect(() => {
        const handlePointerMove = (event) => {
            if (!isDragging.current || !terminalRef.current) return;

            const width = terminalRef.current.offsetWidth;
            const height = terminalRef.current.offsetHeight;

            setPosition({
                x: Math.max(
                    0,
                    Math.min(
                        window.innerWidth - width,
                        event.clientX - dragOffset.current.x
                    )
                ),
                y: Math.max(
                    0,
                    Math.min(
                        window.innerHeight - height,
                        event.clientY - dragOffset.current.y
                    )
                ),
            });
        };

        const handlePointerUp = () => {
            isDragging.current = false;
        };

        const handleResize = () => {
            if (!terminalRef.current) return;

            const width = terminalRef.current.offsetWidth;
            const height = terminalRef.current.offsetHeight;

            setPosition((previous) => ({
                x: Math.max(
                    0,
                    Math.min(previous.x, window.innerWidth - width)
                ),
                y: Math.max(
                    0,
                    Math.min(previous.y, window.innerHeight - height)
                ),
            }));
        };

        window.addEventListener('pointermove', handlePointerMove);
        window.addEventListener('pointerup', handlePointerUp);
        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('pointermove', handlePointerMove);
            window.removeEventListener('pointerup', handlePointerUp);
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    // --------------------------------------
    // RESET POSITION
    // --------------------------------------

    const resetPosition = () => {
        setPosition({
            x: Math.max(10, window.innerWidth - 370),
            y: Math.max(10, window.innerHeight - 280),
        });
    };

    // --------------------------------------
    // TERMINAL LAUNCHER
    // --------------------------------------

    if (!isOpen) {
        return (
            <button
                type="button"
                className="terminal-launcher"
                onClick={() => {
                    setIsOpen(true);
                    setIsMinimized(false);
                }}
                aria-label="Open portfolio terminal"
                title="Open Terminal (Ctrl + `)"
            >
                <i className="bx bx-terminal" aria-hidden="true" />
                <span>Shell</span>
            </button>
        );
    }

    // --------------------------------------
    // TERMINAL WINDOW
    // --------------------------------------

    return (
        <div
            ref={terminalRef}
            className={`terminal-container fade-in ${
                isMinimized ? 'minimized' : ''
            }`}
            style={{
                left: `${position.x}px`,
                top: `${position.y}px`,
            }}
        >
            {/* HEADER */}
            <div
                className="terminal-header"
                onPointerDown={handlePointerDown}
            >
                <div className="terminal-dots">

                    <button
                        type="button"
                        className="dot red"
                        onClick={closeTerminal}
                        aria-label="Close terminal"
                        title="Close"
                    />

                    <button
                        type="button"
                        className="dot yellow"
                        onClick={() => setIsMinimized((previous) => !previous)}
                        aria-label="Minimize terminal"
                        title="Minimize"
                    />

                    <button
                        type="button"
                        className="dot green"
                        onClick={resetPosition}
                        aria-label="Reset terminal position"
                        title="Reset position"
                    />

                </div>

                <div className="terminal-title">
                    paravin@portfolio:~$
                </div>
            </div>

            {/* TERMINAL BODY */}
            {!isMinimized && (
                <div
                    className="terminal-body"
                    onClick={() => inputRef.current?.focus()}
                >
                    <div
                        className="terminal-history"
                        ref={historyRef}
                        aria-live="polite"
                    >
                        {history.map((line, index) => (
                            <div
                                key={`${index}-${line}`}
                                className="terminal-line"
                            >
                                {line}
                            </div>
                        ))}
                    </div>

                    {/* INPUT */}
                    <form
                        className="terminal-input-area"
                        onSubmit={(event) => {
                            event.preventDefault();
                            handleCommand({
                                key: 'Enter',
                            });
                        }}
                    >
                        <span className="prompt">
                            &gt;
                        </span>

                        <input
                            ref={inputRef}
                            id="term-input"
                            type="text"
                            value={input}
                            onChange={(event) => setInput(event.target.value)}
                            spellCheck="false"
                            autoComplete="off"
                            aria-label="Enter terminal command"
                        />
                    </form>
                </div>
            )}
        </div>
    );
};

export default Terminal;
