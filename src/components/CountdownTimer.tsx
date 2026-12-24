
import { useEffect, useRef, useState } from "react";
import { FiClock, FiAlertCircle } from "react-icons/fi";

import "../styles/countdown-timer.css";

type CountdownTimerProps = {
    expiresAt: string;
    onExpire?: () => void;
    label?: string;
};

function CountdownTimer({
    expiresAt,
    onExpire,
    label = "Tempo restante"
}: CountdownTimerProps) {
    const onExpireRef = useRef(onExpire);

    const [remainingSeconds, setRemainingSeconds] = useState(() => {
        return Math.max(
            0,
            Math.floor((new Date(expiresAt).getTime() - Date.now()) / 1000)
        );
    });

    useEffect(() => {
        onExpireRef.current = onExpire;
    }, [onExpire]);

    useEffect(() => {
        const expiration = new Date(expiresAt).getTime();

        if (Number.isNaN(expiration)) return;

        let expired = false;
        let interval: ReturnType<typeof setInterval> | null = null;

        const updateTimer = () => {
            const remaining = Math.max(
                0,
                Math.floor((expiration - Date.now()) / 1000)
            );

            setRemainingSeconds(remaining);

            if (remaining === 0 && !expired) {
                expired = true;

                if (interval) {
                    clearInterval(interval);
                }

                onExpireRef.current?.();
            }
        };

        updateTimer();

        if (!expired) {
            interval = setInterval(updateTimer, 1000);
        }

        return () => {
            if (interval) {
                clearInterval(interval);
            }
        };
    }, [expiresAt]);

    const hours = Math.floor(remainingSeconds / 3600);
    const minutes = Math.floor((remainingSeconds % 3600) / 60);
    const seconds = remainingSeconds % 60;

    const formattedTime = hours > 0
        ? [hours, minutes, seconds]
        : [minutes, seconds];

    const isExpired = remainingSeconds === 0;
    const isUrgent = !isExpired && remainingSeconds <= 300;

    const timerClass = [
        "countdown-timer",
        isUrgent && "countdown-timer--urgent",
        isExpired && "countdown-timer--expired"
    ].filter(Boolean).join(" ");

    return (
        <div className={timerClass} role="timer" aria-live="off">
            <div className="countdown-timer__icon">
                {isExpired ? (
                    <FiAlertCircle size={18} />
                ) : (
                    <FiClock size={18} />
                )}
            </div>

            <div className="countdown-timer__content">
                <span className="countdown-timer__label">
                    {isExpired ? "Tempo esgotado" : label}
                </span>

                <div className="countdown-timer__display">
                    {formattedTime.map((value, index) => (
                        <span className="countdown-timer__unit" key={index}>
                            <span className="countdown-timer__digit">
                                {String(value).padStart(2, "0")}
                            </span>

                            {index < formattedTime.length - 1 && (
                                <span className="countdown-timer__separator">
                                    :
                                </span>
                            )}
                        </span>
                    ))}
                </div>
            </div>

           
        </div>
    );
}

export default CountdownTimer;
