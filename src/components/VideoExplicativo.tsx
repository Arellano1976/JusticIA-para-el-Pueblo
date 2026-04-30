interface VideoExplicativoProps {
  videoId: string;
  titulo?: string;
}

// Un videoId real de YouTube tiene exactamente 11 caracteres alfanuméricos.
// Los placeholders del config tienen formato VIDEO_XXXX o son cadenas vacías.
function esVideoIdValido(id: string): boolean {
  return Boolean(id) && id !== "placeholder" && !id.startsWith("VIDEO_") && id.length === 11;
}

export function VideoExplicativo({ videoId, titulo }: VideoExplicativoProps) {
  if (!esVideoIdValido(videoId)) {
    return (
      <div className="w-full aspect-video bg-gris-100 rounded-2xl flex items-center justify-center">
        <div className="text-center p-6">
          <div className="text-4xl mb-3">🎬</div>
          <p className="text-sm text-gris-500">
            Video explicativo disponible pronto
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full aspect-video rounded-2xl overflow-hidden">
      <iframe
        src={`https://www.youtube.com/embed/${videoId}`}
        title={titulo || "Video explicativo"}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        className="w-full h-full"
        loading="lazy"
      />
    </div>
  );
}
