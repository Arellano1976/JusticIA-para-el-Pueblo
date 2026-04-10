"use client";

import { useEffect, useRef } from "react";

interface ModalProps {
  abierto: boolean;
  onCerrar: () => void;
  titulo?: string;
  children: React.ReactNode;
}

export function Modal({ abierto, onCerrar, titulo, children }: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (abierto) {
      dialog.showModal();
    } else {
      dialog.close();
    }
  }, [abierto]);

  return (
    <dialog
      ref={dialogRef}
      onClose={onCerrar}
      className="backdrop:bg-black/50 bg-white rounded-2xl p-0 max-w-lg w-[calc(100%-2rem)] mx-auto shadow-xl"
    >
      <div className="p-6">
        {titulo && (
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gris-900">{titulo}</h2>
            <button
              onClick={onCerrar}
              className="p-1 rounded-lg hover:bg-gris-100 transition-colors"
              aria-label="Cerrar"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
        )}
        {children}
      </div>
    </dialog>
  );
}
