import { useEffect } from "react";
import { createPortal } from "react-dom";

export default function Modal({ isOpen, onClose, onConfirm, title, children, confirmText = "Confirm", isDanger = false }) {
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }
        return () => { document.body.style.overflow = "unset"; };
    }, [isOpen]);

    if (!isOpen) return null;

    const confirmButtonClass = isDanger 
        ? "bg-rose-600 hover:bg-rose-700 text-white" 
        : "bg-stone-800 hover:bg-stone-700 text-stone-50";

    return createPortal(
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-sm transition-opacity">
            <div className="bg-white rounded-2xl shadow-2xl p-6 sm:p-8 w-full max-w-md transform transition-all animate-fade-in">
                <h2 className="text-xl font-bold text-stone-800 mb-3">{title}</h2>
                <div className="text-stone-600 mb-8 text-sm leading-relaxed">
                    {children}
                </div>
                <div className="flex justify-end gap-3 mt-4">
                    <button
                        type="button"
                        onClick={onClose}
                        className="px-4 py-2 text-sm font-semibold text-stone-600 hover:text-stone-900 bg-stone-100 hover:bg-stone-200 rounded-xl transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        type="button"
                        onClick={onConfirm}
                        className={`px-4 py-2 text-sm font-semibold rounded-xl shadow-sm transition-colors ${confirmButtonClass}`}
                    >
                        {confirmText}
                    </button>
                </div>
            </div>
        </div>,
        document.getElementById("modal-root")
    );
}