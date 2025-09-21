"use client";

import { useEffect, useState } from "react";

export default function Home() {
  // Digital clock
  const [time, setTime] = useState<string>("00:00:00");

  // update jam setiap 1 detik
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const hours = String(now.getHours()).padStart(2, "0");
      const minutes = String(now.getMinutes()).padStart(2, "0");
      const seconds = String(now.getSeconds()).padStart(2, "0");
      setTime(`${hours}:${minutes}:${seconds}`);
    }, 1000);

    return () => clearInterval(interval); // cleanup
  }, []);

  // Stopwatch
  const [isRunning, setIsRunning] = useState(false);
  const [elapsedTime, setElapsedTime] = useState(0); // total waktu dalam milisecond
  const [startTime, setStartTime] = useState<number | null>(null);
  const [laps, setLaps] = useState<number[]>([]);

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isRunning) {
      // simpan waktu mulai (dikurangi elapsedtime biar bisa resume)
      if (startTime === null) setStartTime(Date.now() - elapsedTime);

      interval = setInterval(() => {
        if (startTime !== null) {
          setElapsedTime(Date.now() - startTime);
        }
      }, 100); // update tiap 100ms biar smooth
    }
    return () => clearInterval(interval);
  }, [isRunning, startTime]);

  //Format waktu: mm:ss:ms
  const formatTime = (time: number) => {
    const minutes = String(Math.floor(time / 60000)).padStart(2, "0");
    const seconds = String(Math.floor((time % 60000) / 1000)).padStart(2, "0");
    const milliseconds = String(Math.floor((time % 1000) / 10)).padStart(
      2,
      "0"
    );
    return `${minutes}:${seconds}:${milliseconds}`;
  };

  const handleStartPause = () => {
    if (isRunning) {
      setIsRunning(false);
    } else {
      setIsRunning(true);
      setStartTime(Date.now() - elapsedTime);
    }
  };

  const handleReset = () => {
    setIsRunning(false);
    setElapsedTime(0);
    setStartTime(null);
    setLaps([]);
  };

  const handleLap = () => {
    if (isRunning) {
      setLaps((prev) => [elapsedTime, ...prev]); // tambahkan lap diatas
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-900 dark:to-gray-800">
      <div className="w-full max-w-2xl p-6 space-y-8">
        {/* Branding Title */}
        <h1 className="text-3xl text-center md:text-4xl font-extrabold text-gray-900 dark:text-white tracking-wide">
          HNB Clock & Stopwatch
        </h1>

        {/* Digital Clock */}
        <section className="flex flex-col items-center justify-center rounded-2xl shadow-lg bg-white/80 dark:bg-gray-800/80 backdrop-blur p-8">
          <h1 className="text-xl font-medium mb-4 text-gray-700 dark:text-gray-300 tracking-wide uppercase">
            Digital Clock
          </h1>
          <div className="text-6xl font-extrabold tracking-widest text-gray-900 dark:text-white drop-shadow-sm">
            {time}
          </div>
        </section>

        {/* Stopwatch */}
        <section className="flex flex-col items-center justify-center rounded-2xl shadow-lg bg-white/80 dark:bg-gray-800/80 backdrop-blur p-8">
          <h1 className="text-xl font-medium mb-4 text-gray-700 dark:text-gray-300 tracking-wide uppercase">
            Stopwatch
          </h1>
          <div className="text-5xl font-extrabold text-gray-900 dark:text-white mb-8 drop-shadow-sm tracking-wider">
            {formatTime(elapsedTime)}
          </div>

          {/* Buttons */}
          <div className="flex gap-4">
            <button
              onClick={handleStartPause}
              className={`px-6 py-2.5 rounded-xl text-white font-semibold shadow-md active:scale-95 transition ${
                isRunning
                  ? "bg-yellow-500 hover:bg-yellow-600"
                  : "bg-blue-500 hover:bg-blue-600"
              }`}
            >
              {isRunning ? "Pause" : "Start"}
            </button>

            <button
              onClick={handleLap}
              disabled={!isRunning}
              className="px-6 py-2.5 rounded-xl bg-green-400 text-white font-semibold shadow-md hover:bg-green-500 active:scale-95 transition disabled:opacity-40"
            >
              Lap
            </button>

            <button
              onClick={handleReset}
              className="px-6 py-2.5 rounded-xl bg-gray-300 text-gray-800 font-semibold shadow-md hover:bg-gray-400 active:scale-95 transition"
            >
              Reset
            </button>
          </div>

          {/* Lap Times */}
          {laps.length > 0 && (
            <div className="w-full max-h-60 mt-5 overflow-y-auto space-y-2 text-gray-800 dark:text-gray-200">
              {laps.map((lap, index) => (
                <div
                  key={index}
                  className="flex justify-between px-4 py-2 bg-gray-50 dark:bg-gray-700 rounded-lg"
                >
                  <span className="font-medium">Lap {laps.length - index}</span>
                  <span className="font-mono">{formatTime(lap)}</span>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
