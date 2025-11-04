import React from "react";

export type ToastType = "success" | "error" | "info";

export default function Toast({ message, type = "info", onClose }: { message: string; type?: ToastType; onClose: () => void }) {
  const color =
    type === "success"
      ? "bg-green-500"
      : type === "error"
      ? "bg-red-500"
      : "bg-brand";
  React.useEffect(() => {
    const timer = setTimeout(onClose, 2000);
    return () => clearTimeout(timer);
  }, [onClose]);
  return (
    <div className={`fixed bottom-8 left-1/2 -translate-x-1/2 px-6 py-3 rounded-xl text-white font-bold shadow-lg z-50 ${color} animate-fadeIn`}
      role="status" aria-live="polite">
      {message}
    </div>
  );
}
