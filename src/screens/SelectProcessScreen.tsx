// src/screens/SelectProcessScreen.tsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import MobileLayout from '../components/Layout/MobileLayout';
import ProcessDropdown from '../components/ProcessDropdown';

const SelectProcessScreen: React.FC = () => {
  const [selectedProcess, setSelectedProcess] = useState('');
  const navigate = useNavigate();

  // Continue goes to Punch Screen
  const handleContinue = () => {
    if (selectedProcess) {
      navigate('/punch', { state: { processName: selectedProcess } });
    }
  };

  return (
    <MobileLayout showBack backTo="/">
      <div className="screen-inner">
        <div className="page-title-block">
          <h5 className="page-title">Select Process</h5>
          <p className="page-subtitle">Choose a process to create a schedule</p>
        </div>

        <div className="card-form mt-3">
          <ProcessDropdown value={selectedProcess} onChange={setSelectedProcess} />
        </div>

        {selectedProcess && (
          <div className="selected-preview mt-3">
            <i className="bi bi-check-circle-fill text-success me-2"></i>
            <span><strong>{selectedProcess}</strong> selected</span>
          </div>
        )}

        <button
          className="btn btn-create w-100 mt-4"
          disabled={!selectedProcess}
          onClick={handleContinue}
        >
          <i className="bi bi-arrow-right-circle me-2"></i>
          Continue
        </button>
      </div>
    </MobileLayout>
  );
};

export default SelectProcessScreen;