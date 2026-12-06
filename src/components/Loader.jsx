
import styled from 'styled-components';

const Loader = ({ size = 120, label = 'Loading...' }) => {
    return (
        <StyledWrapper $size={size} role="status" aria-label={label}>
            <div className="loader" aria-hidden="true">
                <div />
                <div />
                <div />
                <div />
            </div>

            <span className="sr-only">{label}</span>
        </StyledWrapper>
    );
};

const StyledWrapper = styled.div`
    --loader-size: ${({ $size }) => `${$size}px`};

    display: inline-flex;
    justify-content: center;
    align-items: center;

    .loader {
        height: var(--loader-size);
        width: var(--loader-size);
        display: flex;
        justify-content: center;
        align-items: center;
        position: relative;
    }

    .loader div {
        height: calc(var(--loader-size) / 4);
        width: calc(var(--loader-size) / 4);
        position: absolute;
        animation: move 4s infinite;
        border-radius: 4px;
    }

    .loader div:nth-child(1) {
        background-color: #9e88f6;
        box-shadow: 0 7px 29px rgba(158, 136, 246, 0.4);
        animation-delay: -1s;
    }

    .loader div:nth-child(2) {
        background-color: #61b7fd;
        box-shadow: 0 7px 29px rgba(97, 183, 253, 0.4);
        animation-delay: -2s;
    }

    .loader div:nth-child(3) {
        background-color: #5ff9af;
        box-shadow: 0 7px 29px rgba(95, 249, 175, 0.4);
        animation-delay: -3s;
    }

    .loader div:nth-child(4) {
        background-color: #f3ab59;
        box-shadow: 0 7px 29px rgba(243, 171, 89, 0.4);
        animation-delay: -4s;
    }

    @keyframes move {
        0% {
            transform: translate(-25px, -25px);
        }

        25% {
            transform: translate(25px, -25px);
        }

        50% {
            transform: translate(25px, 25px);
        }

        75% {
            transform: translate(-25px, 25px);
        }

        100% {
            transform: translate(-25px, -25px);
        }
    }

    .sr-only {
        position: absolute;
        width: 1px;
        height: 1px;
        padding: 0;
        margin: -1px;
        overflow: hidden;
        clip: rect(0, 0, 0, 0);
        white-space: nowrap;
        border: 0;
    }

    @media (prefers-reduced-motion: reduce) {
        .loader div {
            animation: none;
        }

        .loader div:nth-child(1) {
            transform: translate(-25px, -25px);
        }

        .loader div:nth-child(2) {
            transform: translate(25px, -25px);
        }

        .loader div:nth-child(3) {
            transform: translate(25px, 25px);
        }

        .loader div:nth-child(4) {
            transform: translate(-25px, 25px);
        }
    }
`;

export default Loader;
