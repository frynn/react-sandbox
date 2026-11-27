import { useEffect, useState } from "react";

function formatTime(ms: number): string {
  const totalSeconds = Math.floor(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  const tenths = Math.floor((ms % 1000) / 100);

  const formattedMinutes = String(minutes).padStart(2, "0");
  const formattedSeconds = String(seconds).padStart(2, "0");

  return `${formattedMinutes}:${formattedSeconds}.${tenths}`;
}

export default function Stopwatch() {
  const [time, setTime] = useState<number>(0);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [laps, setLaps] = useState<number[]>([]);

  const handleReset = () => {
    setIsRunning(false);
    setTime(0);
    setLaps([]);
  };

  const handleLap = () => {
    setLaps((prev) => [...prev, time]);
  };

  useEffect(() => {
    if (!isRunning) return;
    const timerId = setInterval(() => {
      setTime((prev) => prev + 100);
    }, 100);

    return () => clearInterval(timerId);
  }, [isRunning]);

  return (
    <div className="">
      <h3>Your timer</h3>
      <div>{formatTime(time)}</div>
      <div>
        {isRunning ? (
          <button
            onClick={() => {
              setIsRunning(false);
            }}
          >
            Stop
          </button>
        ) : (
          <button
            onClick={() => {
              setIsRunning(true);
            }}
          >
            Start
          </button>
        )}
        <button onClick={handleLap} disabled={!isRunning}>
          Lap
        </button>
        <button onClick={handleReset}>Reset</button>
      </div>
      <ul>
        {laps.map((item, index) => (
          <li key={index}>
            <b>{index + 1}: </b>
            {formatTime(item)}
          </li>
        ))}
      </ul>
    </div>
  );
}

// Интервьюер обязательно спросит: «А если свернуть вкладку браузера на 2 минуты, твой секундомер на setInterval(..., 100) покажет точное время?»
// Правильный ответ: Нет, не покажет! Браузеры замедляют (троттлят) setInterval в неактивных вкладках до 1 раза в секунду
// (или реже) ради экономии батареи. Поэтому в продакшене для точных таймеров запоминают время старта Date.now() в useRef и в интервале считают разницу Date.now() - startTime.
