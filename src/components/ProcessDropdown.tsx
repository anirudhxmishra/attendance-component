// src/components/ProcessDropdown.tsx
import React, { useState, useRef, useEffect } from 'react';
import { PROCESSES } from '../data/mockData';

interface Props {
  value: string;
  onChange: (val: string) => void;
}

const ProcessDropdown: React.FC<Props> = ({ value, onChange }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleSelect = (p: string) => {
    onChange(p);
    setOpen(false);
  };

  return (
    <div className="form-group-custom">
      <label className="form-label-custom">
        <i className="bi bi-gear-fill me-2"></i>Select Process
      </label>

      <div className="custom-dropdown" ref={ref}>
        {/* Trigger */}
        <button
          type="button"
          className={`custom-dropdown-trigger${open ? ' open' : ''}`}
          onClick={() => setOpen((o) => !o)}
        >
          <span className={value ? 'custom-dropdown-value' : 'custom-dropdown-placeholder'}>
            {value || 'Choose a process'}
          </span>
          <i className={`bi bi-chevron-down custom-dropdown-chevron${open ? ' rotated' : ''}`} />
        </button>

        {/* Menu */}
        {open && (
          <ul className="custom-dropdown-menu">
            {PROCESSES.map((p) => (
              <li
                key={p}
                className={`custom-dropdown-item${value === p ? ' selected' : ''}`}
                onClick={() => handleSelect(p)}
              >
                {value === p && <i className="bi bi-check2 me-2" />}
                {p}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default ProcessDropdown;