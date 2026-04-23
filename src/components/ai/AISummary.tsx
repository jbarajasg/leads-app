import { useState } from "react";
import type { Lead } from "../../types/lead";
import { generateSummary } from "../../utils/aiSummary";

type Props = {
  leads: Lead[];
};

const AISummary = ({ leads }: Props) => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleGenerate = () => {
    setLoading(true);

    // simulación de IA (delay)
    setTimeout(() => {
      const summary = generateSummary(leads);
      setResult(summary);
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="bg-white p-4 rounded-xl shadow space-y-3">
      <h2 className="text-lg font-semibold">AI Summary</h2>

      <button
        onClick={handleGenerate}
        className="bg-blue-600 hover:bg-blue-700 transition text-white px-4 py-2 rounded-lg w-full md:w-auto"
      >
        Generar resumen
      </button>

      {loading && <p className="text-gray-500">Generando análisis...</p>}

      {result && (
        <div className="space-y-2 mt-3">
          <p>
            <strong>Análisis:</strong> {result.analisis}
          </p>
          <p>
            <strong>Fuente principal:</strong> {result.fuente_principal}
          </p>
          <p>
            <strong>Recomendaciones:</strong> {result.recomendaciones}
          </p>
        </div>
      )}
    </div>
  );
};
export default AISummary;
