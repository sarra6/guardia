import { useState } from 'react';
import Modal from './Modal';
import { FileText, Download, X } from 'lucide-react';

const MOCK_PAGES = {
  'Permis_conduire.pdf': [
    { type: 'header', text: 'PERMIS DE CONDUIRE' },
    { type: 'field', label: 'Nom', value: 'Mansouri' },
    { type: 'field', label: 'Prénom', value: 'Ali' },
    { type: 'field', label: 'N°', value: 'TN-2024-00893' },
    { type: 'field', label: 'Catégorie', value: 'B - Véhicules légers' },
    { type: 'field', label: 'Valide du', value: '15/01/2024' },
    { type: 'field', label: 'Valide au', value: '15/01/2034' },
  ],
  'Carte_grise.pdf': [
    { type: 'header', text: 'CARTE GRISE' },
    { type: 'field', label: 'Propriétaire', value: 'Mansouri Ali' },
    { type: 'field', label: 'Véhicule', value: 'Toyota Corolla' },
    { type: 'field', label: 'Immatriculation', value: 'TU-1234-ABC' },
    { type: 'field', label: 'Date 1ère immat', value: '2021-02-10' },
    { type: 'field', label: 'Puissance', value: '7 CV' },
  ],
  'Visite_technique.pdf': [
    { type: 'header', text: 'CERTIFICAT DE VISITE TECHNIQUE' },
    { type: 'field', label: 'Véhicule', value: 'Toyota Corolla TU-1234' },
    { type: 'field', label: 'Date', value: '12/03/2025' },
    { type: 'field', label: 'Résultat', value: 'FAVORABLE' },
    { type: 'field', label: 'Prochain contrôle', value: '12/09/2025' },
  ],
  'Contrat_travail.pdf': [
    { type: 'header', text: 'CONTRAT DE TRAVAIL' },
    { type: 'field', label: 'Employé', value: 'Ali Mansouri' },
    { type: 'field', label: 'Poste', value: 'Chauffeur' },
    { type: 'field', label: 'Date début', value: '01/03/2021' },
    { type: 'field', label: 'Type', value: 'CDI' },
  ],
  'Assurance.pdf': [
    { type: 'header', text: 'ATTESTATION D\'ASSURANCE' },
    { type: 'field', label: 'Assuré', value: 'Mansouri Ali' },
    { type: 'field', label: 'Véhicule', value: 'Toyota Corolla TU-1234' },
    { type: 'field', label: 'Police', value: 'POL-2024-00567' },
    { type: 'field', label: 'Valide du', value: '01/01/2025' },
    { type: 'field', label: 'Valide au', value: '31/12/2025' },
  ],
  'default': [
    { type: 'header', text: 'DOCUMENT' },
    { type: 'field', label: 'Nom', value: 'Document' },
    { type: 'field', label: 'Format', value: 'PDF' },
    { type: 'field', label: 'Taille', value: '2.4 MB' },
  ],
};

function buildTextFile(fileName, pages) {
  const lines = [fileName, '='.repeat(40), ''];
  pages.forEach((p) => {
    if (p.type === 'header') {
      lines.push(p.text);
      lines.push('-'.repeat(40));
    } else {
      lines.push(`${p.label}: ${p.value}`);
    }
  });
  lines.push('', '-- Document généré par GUARDIA --');
  return lines.join('\n');
}

export default function DocumentViewer({ fileName, isOpen, onClose }) {
  const pages = MOCK_PAGES[fileName] || MOCK_PAGES['default'];

  const handleDownload = () => {
    const content = buildTextFile(fileName, pages);
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName.replace(/\.(pdf|jpg|png)$/i, '.txt');
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={fileName} size="sm" footer={
      <>
        <button className="g-btn-ghost" onClick={onClose}>Fermer</button>
        <button className="g-btn-primary" onClick={handleDownload}>
          <Download size={14} /> Télécharger
        </button>
      </>
    }>
      <div style={{ background: 'var(--c-elevated)', borderRadius: 12, padding: 24, border: '1px solid var(--c-border)' }}>
        {pages.map((p, i) => {
          if (p.type === 'header') {
            return (
              <div key={i} style={{ textAlign: 'center', marginBottom: 18, paddingBottom: 14, borderBottom: '2px solid var(--c-brand)' }}>
                <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 16, color: 'var(--c-brand)', letterSpacing: '.04em' }}>{p.text}</div>
              </div>
            );
          }
          return (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px dashed var(--c-border)' }}>
              <span style={{ fontSize: 12, color: 'var(--c-t2)', fontWeight: 500 }}>{p.label}</span>
              <span style={{ fontSize: 12, color: 'var(--c-t1)', fontWeight: 700, fontFamily: "'JetBrains Mono', monospace" }}>{p.value}</span>
            </div>
          );
        })}
      </div>
    </Modal>
  );
}
