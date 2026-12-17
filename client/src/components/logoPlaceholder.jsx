import { useState } from "react";

export default function LogoPlaceholder({ size = "md", showLabel = true }) {
  const [imgError, setImgError] = useState(false);

  const boxSize =
    size === "sm" ? "w-10 h-10" : size === "lg" ? "w-44 h-44" : "w-36 h-36";

  return (
    <div className="inline-flex flex-col items-center select-none">
      <div
        className={`${boxSize} rounded-xl border border-oso-primary/25 bg-white p-1.5 flex items-center justify-center overflow-hidden`}
      >
        {!imgError ? (
          <img
            src="/logo.webp"
            alt="Ormoc Strays Oasis logo"
            onError={() => setImgError(true)}
            className="w-full h-full object-contain"
          />
        ) : (
          <svg
            viewBox="0 0 96 96"
            className="w-full h-full"
            aria-label="OSO Logo Placeholder"
          >
            <circle
              cx="48"
              cy="48"
              r="40"
              fill="none"
              stroke="#004BAD"
              strokeWidth="3"
            />
            <ellipse cx="48" cy="56" rx="13" ry="10" fill="#20ABC7" />
            <circle cx="32" cy="40" r="5.5" fill="#004BAD" />
            <circle cx="43" cy="34" r="5.5" fill="#20ABC7" />
            <circle cx="53" cy="34" r="5.5" fill="#004BAD" />
            <circle cx="64" cy="40" r="5.5" fill="#20ABC7" />
          </svg>
        )}
      </div>
      {showLabel && (
        <span className="mt-2 text-xs font-semibold uppercase tracking-wider text-oso-primary">
          Ormoc Strays Oasis
        </span>
      )}
    </div>
  );
}