import { useRef, useState } from "react";

const TinyDrive = () => {
  const [isDriving, setIsDriving] = useState(false);
  const [driveCount, setDriveCount] = useState(0);
  const driveCompleted = useRef(true);

  const handleDrive = () => {
    if (!isDriving) {
      driveCompleted.current = false;
      setIsDriving(true);
    }
  };

  const handleDriveEnd = () => {
    if (driveCompleted.current) return;
    driveCompleted.current = true;
    setDriveCount((count) => count + 1);
    setIsDriving(false);
  };

  return (
    <section
      aria-labelledby="tiny-drive-title"
      className="rounded-2xl border border-white/10 bg-[#080916]/80 p-4 sm:p-5"
    >
      <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-aqua">
        Tiny break
      </p>
      <h3
        className="mt-2 text-lg font-semibold text-white"
        id="tiny-drive-title"
      >
        Take a tiny drive
      </h3>
      <p className="mt-1 text-xs leading-5 text-neutral-400">
        Send the little car for a spin.
      </p>

      <div
        aria-hidden="true"
        className="car-drive-field mt-4 rounded-xl border border-white/[0.08]"
      >
        <div className="car-roadway" />
        <span
          className={`car-drive-track${isDriving ? " car-driving" : ""}`}
          onAnimationEnd={handleDriveEnd}
        >
          <svg className="car-drive-icon" fill="none" viewBox="0 0 48 32">
            <path
              d="M6 20h2.2a4.5 4.5 0 0 1 8.6 0h8.4a4.5 4.5 0 0 1 8.6 0H36a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2h-2l-3.8-5.2A3 3 0 0 0 27.8 6H15a3 3 0 0 0-2.8 1.9L9.7 14H6a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2Z"
              fill="#67e8f9"
              stroke="#cffafe"
              strokeLinejoin="round"
              strokeWidth="1.5"
            />
            <path
              d="m14 12 1.3-3.2a1 1 0 0 1 .9-.6h4.3V12H14Zm8.5 0V8.2h5.2a1 1 0 0 1 .8.4l2.5 3.4h-8.5Z"
              fill="#164e63"
            />
            <circle cx="13" cy="21" r="2.5" fill="#0f172a" stroke="#a5f3fc" />
            <circle cx="29" cy="21" r="2.5" fill="#0f172a" stroke="#a5f3fc" />
          </svg>
        </span>
      </div>

      <div className="mt-3 flex items-center justify-between gap-2">
        <p aria-live="polite" className="text-[11px] text-neutral-400">
          Trips completed: {driveCount}
        </p>
        <button
          className="min-h-10 shrink-0 rounded-lg border border-cyan-200/20 bg-cyan-200/[0.08] px-3 py-2 text-xs font-semibold text-cyan-100 transition hover:bg-cyan-200/[0.15] focus-visible:outline-2 focus-visible:outline-aqua disabled:cursor-wait disabled:opacity-60"
          disabled={isDriving}
          onClick={handleDrive}
          type="button"
        >
          {isDriving
            ? "Driving..."
            : driveCount === 0
              ? "Drive"
              : "Drive again"}
        </button>
      </div>
    </section>
  );
};

export default TinyDrive;
