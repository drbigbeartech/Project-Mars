import React, { useRef, useState } from 'react';
import { FileSpreadsheet, UploadCloud, X } from 'lucide-react';
import { parseImportedCatalog, type Product } from '../data/catalog';
import { useDialogModal } from '../hooks/useDialogModal';

interface CatalogueUploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onImportProducts: (products: Product[]) => void;
}

const SAMPLE_CSV = `name,category,price,designer,origin,dimensions,description
"Cortina Curved Sofa",Sofas,13900,"Studio Mars","Meda, Italy","340 × 125 × 74 cm","Sculpted modular bouclé sofa."
"Como Travertine Credenza",Tables,7800,"Lorenzo Bellini","Tivoli, Italy","240 × 52 × 72 cm","Fluted smoked oak and honed stone."`;

export const CatalogueUploadModal: React.FC<CatalogueUploadModalProps> = ({
  isOpen,
  onClose,
  onImportProducts,
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useDialogModal(dialogRef, isOpen, () => {
    setError(null);
    onClose();
  });

  const handleFile = async (file: File) => {
    setError(null);
    try {
      const text = await file.text();
      const imported = parseImportedCatalog(text, file.name);
      if (imported.length === 0) {
        throw new Error('No product rows detected in file.');
      }
      onImportProducts(imported);
      dialogRef.current?.close();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to parse file.');
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="modal-dialog modal-dialog--narrow"
      id="catalogue-upload-dialog"
      aria-labelledby="upload-modal-title"
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      <div className="form-pad">
        <button
          type="button"
          className="modal-close"
          aria-label="Close catalogue import modal"
          onClick={() => dialogRef.current?.close()}
        >
          <X size={18} strokeWidth={1.4} />
        </button>

        <span className="eyebrow">Company Presentation Ready</span>
        <h1
          id="upload-modal-title"
          className="font-display"
          style={{ fontSize: '2.2rem', marginTop: '0.45rem', lineHeight: 1.1 }}
        >
          Import Your Catalogue
        </h1>
        <p style={{ marginTop: '0.65rem', fontSize: '0.9rem', color: 'var(--ink-umber)', lineHeight: 1.65 }}>
          Project Mars is pre-wired for live catalogue ingestion. Drop a CSV or JSON file to
          preview your company’s real SKUs, pricing, and specs inside this storefront instantly.
        </p>

        <div
          className={`dropzone ${dragging ? 'dragging' : ''}`}
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragging(false);
            const file = e.dataTransfer.files?.[0];
            if (file) handleFile(file);
          }}
        >
          <UploadCloud size={28} strokeWidth={1.25} style={{ marginInline: 'auto', color: 'var(--accent-bronze)' }} />
          <p className="font-display" style={{ fontSize: '1.35rem', marginTop: '0.75rem' }}>
            Drop CSV or JSON catalogue here
          </p>
          <p style={{ fontSize: '0.78rem', color: 'var(--ink-taupe)', marginTop: '0.25rem' }}>
            Fields supported: name, category, price, designer, origin, dimensions, image, description
          </p>
          <input
            ref={inputRef}
            type="file"
            accept=".csv,.json"
            style={{ display: 'none' }}
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) handleFile(file);
            }}
          />
          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', marginTop: '1.25rem', flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => inputRef.current?.click()}
            >
              Choose File
            </button>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => {
                const demo = parseImportedCatalog(SAMPLE_CSV, 'sample.csv');
                onImportProducts(demo);
                dialogRef.current?.close();
              }}
            >
              <FileSpreadsheet size={14} strokeWidth={1.5} />
              <span>Test With Sample CSV</span>
            </button>
          </div>
        </div>

        {error && (
          <p
            role="alert"
            style={{
              marginTop: '1rem',
              fontSize: '0.82rem',
              color: '#8f2d1e',
            }}
          >
            {error}
          </p>
        )}

        <pre className="code-sample">{SAMPLE_CSV}</pre>
      </div>
    </dialog>
  );
};
