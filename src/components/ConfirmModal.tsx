"use client";

export default function ConfirmModal({
  open,
  title = "Confirm",
  message,
  confirmText = "Confirm",
  cancelText = "Cancel",
  danger = false,
  loading = false,
  onConfirm,
  onClose
}: {
  open: boolean;
  title?: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  danger?: boolean;
  loading?: boolean;
  onConfirm: () => void;
  onClose: () => void;
}) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
    >
      <div
        className="absolute inset-0 bg-black/40"
        onClick={loading ? undefined : onClose}
      />

      <div className="relative w-full max-w-md rounded-2xl bg-white p-5 shadow-lg">
        <div className="space-y-1">
          <h3 className="text-lg font-semibold">{title}</h3>
          <p className="text-sm text-gray-600">{message}</p>
        </div>

        <div className="mt-5 flex justify-end gap-2">
          <button
            className="rounded-lg border-2 px-4 py-2 text-sm hover:opacity-80 disabled:opacity-50 border-[#0b0e29] cursor-pointer hover:bg-[#0b0e29]/5"
            onClick={onClose}
            disabled={loading}
          >
            {cancelText}
          </button>

          <button
            className={`rounded-lg px-4 py-2 text-sm text-white hover:opacity-90 disabled:opacity-50 cursor-pointer ${
              danger ? "bg-[#ff0548]" : "bg-gray-900"
            }`}
            onClick={onConfirm}
            disabled={loading}
          >
            {loading ? "Working..." : confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}
