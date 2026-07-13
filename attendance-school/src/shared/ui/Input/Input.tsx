import type { InputHTMLAttributes } from "react";

import clsx from "clsx";

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  error?: string;
}

export function Input({ error, className, ...props }: Props) {
  return (
    <div className="space-y-1">
      <input
        {...props}
        className={clsx(
          "w-full rounded-lg border p-3 outline-none",
          error ? "border-red-500" : "border-gray-300",
          className,
        )}
      />

      {error && <p className="text-sm text-red-500">{error}</p>}
    </div>
  );
}
