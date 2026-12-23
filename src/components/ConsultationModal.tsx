import React, { useEffect, useRef, useState } from 'react';
import { Check, X } from 'lucide-react';
import { useDialogModal } from '../hooks/useDialogModal';

interface ConsultationModalProps {
  isOpen: boolean;
  preselectedNote?: string;
  onClose: () => void;
}

export const ConsultationModal: React.FC<ConsultationModalProps> = ({
  isOpen,
  preselectedNote,
  onClose,
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: 'Entire Home',
    area: '320',
    timeline: '3–6 Months',
    notes: '',
  });

  useEffect(() => {
    if (isOpen && preselectedNote) {
      setFormData((prev) => ({
        ...prev,
        notes: `Interested in incorporating ${preselectedNote} into our space.`,
      }));
    }
  }, [isOpen, preselectedNote]);

  useDialogModal(dialogRef, isOpen, () => {
    setSubmitted(false);
    onClose();
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <dialog
      ref={dialogRef}
      className="modal-dialog modal-dialog--narrow modal-dialog--dark"
      id="consultation-dialog"
      aria-labelledby="consultation-title"
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      <div className="form-pad">
        <button
          type="button"
          className="modal-close modal-close--dark"
          aria-label="Close studio consultation modal"
          onClick={() => dialogRef.current?.close()}
        >
          <X size={18} strokeWidth={1.4} />
        </button>

        {submitted ? (
          <div style={{ textAlign: 'center', paddingBlock: '2.5rem' }}>
            <div
              style={{
                width: '48px',
                height: '48px',
                borderRadius: '50%',
                backgroundColor: 'var(--accent-bronze-light)',
                color: 'var(--surface-obsidian)',
                display: 'grid',
                placeItems: 'center',
                marginInline: 'auto',
                marginBottom: '1.5rem',
              }}
            >
              <Check size={22} strokeWidth={1.6} />
            </div>
            <h1 id="consultation-title" className="font-display" style={{ fontSize: '2.25rem' }}>
              Consultation Confirmed
            </h1>
            <p
              style={{
                marginTop: '0.85rem',
                color: 'var(--ink-light-muted)',
                fontSize: '0.92rem',
                lineHeight: 1.7,
              }}
            >
              Thank you, {formData.name || 'Guest'}. Our Principal Interior Architect will contact{' '}
              <strong>{formData.email}</strong> within 24 hours to arrange your private briefing for{' '}
              <strong>{formData.projectType}</strong> ({formData.area} m²).
            </p>
            <button
              type="button"
              className="btn btn-primary-light"
              style={{ marginTop: '2rem' }}
              onClick={() => dialogRef.current?.close()}
            >
              Return to Atelier
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <span className="eyebrow eyebrow--light">Interior Design Studio</span>
            <h1
              id="consultation-title"
              className="font-display"
              style={{ fontSize: 'clamp(1.9rem, 3vw, 2.5rem)', marginTop: '0.45rem', lineHeight: 1.1 }}
            >
              Commission a Space
            </h1>
            <p style={{ marginTop: '0.65rem', color: 'var(--ink-light-muted)', fontSize: '0.9rem' }}>
              Full-scale architectural interiors for homes, residential towers, boutique hotels, and
              executive offices.
            </p>

            <div className="form-grid">
              <div className="form-field">
                <label htmlFor="consult-name">Full Name</label>
                <input
                  id="consult-name"
                  required
                  type="text"
                  placeholder="Elena Rossi"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>

              <div className="form-field">
                <label htmlFor="consult-email">Email Address</label>
                <input
                  id="consult-email"
                  required
                  type="email"
                  placeholder="elena@studio.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>

              <div className="form-field">
                <label htmlFor="consult-type">Project Scope</label>
                <select
                  id="consult-type"
                  value={formData.projectType}
                  onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                >
                  <option>Entire Home</option>
                  <option>Apartment / Penthouse</option>
                  <option>Commercial Building</option>
                  <option>Executive Office</option>
                  <option>Boutique Hotel / Hospitality</option>
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="consult-area">Approximate Area (m²)</label>
                <input
                  id="consult-area"
                  type="number"
                  min={20}
                  max={50000}
                  value={formData.area}
                  onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                />
              </div>

              <div className="form-field form-field--full">
                <label htmlFor="consult-timeline">Target Timeline</label>
                <select
                  id="consult-timeline"
                  value={formData.timeline}
                  onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                >
                  <option>Immediate (1–3 Months)</option>
                  <option>3–6 Months</option>
                  <option>6–12 Months</option>
                  <option>New Build / Architectural Planning</option>
                </select>
              </div>

              <div className="form-field form-field--full">
                <label htmlFor="consult-notes">Architectural Brief & Notes</label>
                <textarea
                  id="consult-notes"
                  rows={3}
                  placeholder="Share room count, preferred materials, or inspiration..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                />
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-primary-light btn-full"
              style={{ marginTop: '2rem' }}
            >
              Request Private Briefing
            </button>
          </form>
        )}
      </div>
    </dialog>
  );
};
