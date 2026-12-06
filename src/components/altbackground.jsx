
import React from 'react';
import styled from 'styled-components';

const Pattern = () => {
    return (
        <StyledWrapper className="section-pattern-bg" aria-hidden="true">
            <div className="pattern-container">
                <div className="pattern-bg">
                    <svg
                        className="cube-svg cube-one"
                        viewBox="0 0 120 104"
                        preserveAspectRatio="xMidYMid meet"
                    >
                        <defs>
                            <linearGradient id="cube-light-one" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stopColor="#a8edea" />
                                <stop offset="100%" stopColor="#fed6e3" />
                            </linearGradient>

                            <linearGradient id="cube-dark-one" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stopColor="#232526" />
                                <stop offset="100%" stopColor="#414345" />
                            </linearGradient>

                            <linearGradient id="cube-mid-one" x1="100%" y1="0%" x2="0%" y2="100%">
                                <stop offset="0%" stopColor="#4b6cb7" />
                                <stop offset="100%" stopColor="#182848" />
                            </linearGradient>
                        </defs>

                        <g className="cube">
                            <path d="M60 70 L0 35 L60 0 L120 35 Z" fill="url(#cube-light-one)" />
                            <path d="M60 70 L60 104 L0 69 L0 35 Z" fill="url(#cube-dark-one)" />
                            <path d="M60 70 L120 35 L120 69 L60 104 Z" fill="url(#cube-mid-one)" />
                        </g>
                    </svg>

                    <svg
                        className="cube-svg cube-two"
                        viewBox="0 0 120 104"
                        preserveAspectRatio="xMidYMid meet"
                    >
                        <path d="M60 70 L0 35 L60 0 L120 35 Z" fill="#a8edea" />
                        <path d="M60 70 L60 104 L0 69 L0 35 Z" fill="#334155" />
                        <path d="M60 70 L120 35 L120 69 L60 104 Z" fill="#4b6cb7" />
                    </svg>

                    <svg
                        className="cube-svg cube-three"
                        viewBox="0 0 120 104"
                        preserveAspectRatio="xMidYMid meet"
                    >
                        <path d="M60 70 L0 35 L60 0 L120 35 Z" fill="#fed6e3" />
                        <path d="M60 70 L60 104 L0 69 L0 35 Z" fill="#475569" />
                        <path d="M60 70 L120 35 L120 69 L60 104 Z" fill="#6366f1" />
                    </svg>

                    <div className="pattern-overlay" />
                </div>
            </div>
        </StyledWrapper>
    );
};

const StyledWrapper = styled.div`
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    z-index: 0;
    pointer-events: none;
    overflow: hidden;

    .pattern-container {
        width: 100%;
        height: 100%;
        background: #111827;
    }

    .pattern-bg {
        position: relative;
        width: 100%;
        height: 100%;
        overflow: hidden;

        background:
            repeating-linear-gradient(
                135deg,
                #0f172a 0px,
                #0f172a 60px,
                rgba(30, 41, 59, 0.7) 70px,
                #1e293b 130px
            );
    }

    .cube-svg {
        position: absolute;
        width: 150px;
        height: 131px;
        opacity: 0.22;
        filter: drop-shadow(0 10px 20px rgba(0, 0, 0, 0.15));
        animation: cubeMove 15s ease-in-out infinite alternate;
    }

    .cube-one {
        top: 15%;
        left: 12%;
        opacity: 0.35;
    }

    .cube-two {
        top: 45%;
        right: 15%;
        width: 120px;
        animation-delay: -5s;
        animation-duration: 19s;
    }

    .cube-three {
        bottom: 8%;
        left: 42%;
        width: 100px;
        opacity: 0.15;
        animation-delay: -9s;
        animation-duration: 17s;
    }

    .pattern-overlay {
        position: absolute;
        inset: 0;
        background: linear-gradient(
            135deg,
            rgba(15, 23, 42, 0.15),
            rgba(15, 23, 42, 0.55)
        );
    }

    @keyframes cubeMove {
        from {
            transform: translate3d(0, 0, 0) rotate(0deg) scale(1);
        }

        to {
            transform: translate3d(2vw, 5vh, 0) rotate(5deg) scale(1.1);
        }
    }

    @media (max-width: 768px) {
        .cube-svg {
            width: 100px;
            height: 87px;
        }

        .cube-one {
            left: 5%;
        }

        .cube-two {
            right: 5%;
        }
    }

    @media (prefers-reduced-motion: reduce) {
        .cube-svg {
            animation: none;
        }
    }
`;

export default Pattern;
