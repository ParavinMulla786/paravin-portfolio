import { useEffect, useRef, useState } from 'react';
import './Terminal.css';

const COMMANDS = {
    help: 'Available commands: help, about, skills, projects, experience, contact, github, resume, clear',
    about: 'Paravin Mulla — MERN Stack Developer and Software Developer from Pune, India.',
    skills: 'Frontend: React.js, JavaScript, HTML, CSS. Backend: Node.js, Express.js, REST APIs. Database: MongoDB, Mongoose, MySQL.',
    projects: 'EduLearn LMS, Multi-Vendor E-Commerce, Smart E-Waste Management, Project Management System.',
    experience: 'Approximately 6 months as a MERN Stack Developer Intern at Scalefull Technologies.',
    contact: 'Email: paravinmulla2004@gmail.com',
    github: 'Opening GitHub profile...',
    resume: 'Opening resume.pdf...',
};

const Terminal = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [history, setHistory] = useState([
        "Paravin's developer terminal",
        "Type 'help' to see available commands.",
    ]);
    const [input, setInput] = useState('');
    const [typedBoot, setTypedBoot] = useState('');
    const inputRef = useRef(null);
    const bootText = "Welcome to Paravin's developer shell.";

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.ctrlKey && e.key === '`') {
                setIsOpen(prev => !prev);
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    useEffect(() => {
        if (isOpen) inputRef.current?.focus();
    }, [isOpen]);

    useEffect(() => {
        if (!isOpen) return;

        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            setTypedBoot(bootText);
            return;
        }

        if (typedBoot.length >= bootText.length) return;

        const timer = window.setTimeout(() => {
            setTypedBoot(bootText.slice(0, typedBoot.length + 1));
        }, 35);

        return () => window.clearTimeout(timer);
    }, [isOpen, typedBoot, bootText]);

    const handleCommand = (event) => {
        if (event.key !== 'Enter') return;

        const command = input.trim().toLowerCase();
        if (!command) return;

        if (command === 'clear') {
            setHistory([]);
            setInput('');
            return;
        }

        const response = COMMANDS[command]
            || `Command not found: ${command}. Type 'help' for available commands.`;

        setHistory((previous) => [...previous, `> ${input.trim()}`, response]);
        setInput('');

        if (command === 'github') {
            window.open('https://github.com/ParavinMulla786', '_blank', 'noopener,noreferrer');
        }
        if (command === 'resume') {
            window.open('/resume.pdf', '_blank', 'noopener,noreferrer');
        }
    };

    if (!isOpen) {
        return (
            <button type="button" className="terminal-launcher" onClick={() => setIsOpen(true)} aria-label="Open developer terminal">
                <i className="bx bx-terminal" aria-hidden="true" />
                <span>Shell</span>
            </button>
        );
    }

    return (
        <div
            className="terminal-container"
            role="dialog"
            aria-label="Interactive developer terminal"
        >
            <div className="terminal-header">
                <div className="terminal-dots">
                    <button type="button" className="dot red" onClick={() => setIsOpen(false)} aria-label="Close terminal" />
                    <span className="dot yellow" />
                    <span className="dot green" />
                </div>
                <div className="terminal-title">paravin@portfolio:~$</div>
            </div>
            <div className="terminal-body" onClick={() => inputRef.current?.focus()}>
                {typedBoot && (
                    <div className="terminal-line terminal-boot">
                        {typedBoot}
                        {typedBoot.length < bootText.length && <span aria-hidden="true">_</span>}
                    </div>
                )}
                <div className="terminal-history">
                    {history.map((line, i) => (
                        <div key={`${line}-${i}`} className="terminal-line">{line}</div>
                    ))}
                </div>
                <div className="terminal-input-area">
                    <span className="prompt">&gt; </span>
                    <input
                        ref={inputRef}
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={handleCommand}
                        spellCheck="false"
                        aria-label="Terminal command"
                    />
                </div>
            </div>
        </div>
    );
};

export default Terminal;