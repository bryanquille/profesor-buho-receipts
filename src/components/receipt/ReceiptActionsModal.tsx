import { useEffect, useId } from "react";
import { CloseIcon, DownloadIcon, ShareIcon } from "../ui/Icons";
import Loader from "../ui/Loader";

interface ReceiptActionsModalPropsTypes {
  isOpen: boolean;
  isLoading: boolean;
  errorMessage: string | null;
  onClose: () => void;
  image: string | null;
}

function ReceiptActionsModal({ isOpen, isLoading, errorMessage, onClose, image }: ReceiptActionsModalPropsTypes) {
  const titleId = useId();

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleDownload = () => {
    if (!image) return;
    const link = document.createElement('a');
    link.download = `Recibo-${Date.now()}.png`;
    link.href = image;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleShare = async () => {
    if (!image) return;
    try {
      const blob = await (await fetch(image)).blob();
      const file = new File([blob], 'recibo.png', { type: blob.type });

      if (navigator.share && navigator.canShare?.({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: 'Recibo de Pago - Profesor Búho',
        });
      } else {
        alert("Tu navegador no soporta compartir archivos. Por favor, descarga la imagen.");
      }
    } catch (error) {
      console.error("Error compartiendo el recibo:", error);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      className="fixed inset-0 z-50 grid place-items-center bg-mist-900/90"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className="w-11/12 max-w-125 p-4 flex flex-col justify-center items-center gap-3 border-2 border-gray-900 rounded-xl bg-gray-200"
      >
        <header className="relative p-3 w-full">
          <h2 id={titleId} className="font-semibold text-xl text-center text-slate-950">
            Vista previa y acciones
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="cursor-pointer absolute top-2 right-0 p-2 rounded-full text-slate-950 hover:bg-gray-300 transition-colors duration-150 ease-in md:top-3 md:right-3"
          >
            <CloseIcon />
          </button>
        </header>

        {isLoading && (
          <div className="grid place-items-center gap-2">
            <Loader />
            <p className="text-2xl text-slate-950">Generando Recibo...</p>
          </div>
        )}

        {!isLoading && errorMessage && (
          <div className="p-4 flex flex-col items-center gap-3 text-center">
            <p className="text-slate-950" role="alert">{errorMessage}</p>
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer px-4 py-2 rounded-xl font-semibold bg-secondary hover:bg-amber-400 text-primary"
            >
              Cerrar
            </button>
          </div>
        )}

        {!isLoading && !errorMessage && image && (
          <>
            <main>
              <img
                src={image}
                alt="Vista previa del recibo"
                className="max-h-[60vh] object-contain"
              />
            </main>
            <footer className="mt-auto mb-5 p-3 flex justify-evenly items-center gap-6 border-2 border-gray-500 rounded-xl bg-gray-300 text-slate-800">
              <button
                type="button"
                onClick={handleDownload}
                className="cursor-pointer p-3 grid place-items-center gap-1.5 rounded-xl hover:outline-2 hover:text-slate-950 hover:inset-shadow-xs hover:inset-shadow-slate-400 transition-all duration-100 ease-in"
              >
                <DownloadIcon />
                <span className="text-sm">Descargar</span>
              </button>
              <button
                type="button"
                onClick={handleShare}
                className="cursor-pointer p-3 grid place-items-center gap-1.5 rounded-xl hover:outline-2 hover:text-slate-950 hover:inset-shadow-xs hover:inset-shadow-slate-400 transition-all duration-100 ease-in"
              >
                <ShareIcon />
                <span className="text-sm">Compartir</span>
              </button>
            </footer>
          </>
        )}
      </section>
    </div>
  );
}

export default ReceiptActionsModal;
