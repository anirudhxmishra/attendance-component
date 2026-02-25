// src/screens/ScheduleDetailScreen.tsx
import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import MobileLayout from '../components/Layout/MobileLayout';
import { Schedule } from '../data/mockData';

const ScheduleDetailScreen: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const schedule: Schedule = location.state?.schedule || {
    id: 'SCH-002',
    processName: 'Packaging Unit B',
    createdDate: '2026-02-21',
    status: 'active',
  };

  const statusConfig: Record<Schedule['status'], { label: string; cls: string }> = {
    new: { label: 'New', cls: 'badge-new' },
    active: { label: 'Active', cls: 'badge-active' },
    completed: { label: 'Completed', cls: 'badge-completed' },
  };
  const cfg = statusConfig[schedule.status];

  return (
    <MobileLayout showBack backTo="/">
      <div className="screen-inner">
        <div className="page-title-block">
          <h5 className="page-title">Schedule Detail</h5>
        </div>

        {/* Schedule ID + Process Name */}
        <div className="detail-card mb-4">
          <div className="detail-row">
            <span className="detail-label"><i className="bi bi-hash me-1"></i>Schedule ID</span>
            <span className="detail-value">{schedule.id}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label"><i className="bi bi-gear me-1"></i>Process Name</span>
            <span className="detail-value">{schedule.processName}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label"><i className="bi bi-calendar3 me-1"></i>Created Date</span>
            <span className="detail-value">{schedule.createdDate}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label"><i className="bi bi-circle-fill me-1"></i>Status</span>
            <span className={`status-badge ${cfg.cls}`}>{cfg.label}</span>
          </div>
          {/* Total Qty Produced */}
          <div className="detail-row">
            <span className="detail-label"><i className="bi bi-boxes me-1"></i>Total Qty Produced</span>
            <span className="detail-value">—</span>
          </div>
        </div>

        <div className="d-grid gap-3 mt-2">
          <button
            className="btn fw-semibold d-flex align-items-center justify-content-center gap-2"
            style={{
              background: '#d4edda',
              color: '#155724',
              border: '2px solid #6abf8a',
              borderRadius: '12px',
              padding: '14px 20px',
              fontSize: '1rem',
              letterSpacing: '0.01em',
              boxShadow: '0 2px 8px rgba(106,191,138,0.25)',
              transition: 'transform 0.15s ease, box-shadow 0.15s ease',
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(-2px)';
              (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 6px 16px rgba(106,191,138,0.35)';
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(0)';
              (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 2px 8px rgba(106,191,138,0.25)';
            }}
            onClick={() => navigate('/punch', { state: { processName: schedule.processName } })}
          >
            <i className="bi bi-box-arrow-in-right" style={{ fontSize: '1.15rem' }}></i>
            Punch In
          </button>

          <button
            className="btn fw-semibold d-flex align-items-center justify-content-center gap-2"
            style={{
              background: '#f8d7da',
              color: '#721c24',
              border: '2px solid #e8909a',
              borderRadius: '12px',
              padding: '14px 20px',
              fontSize: '1rem',
              letterSpacing: '0.01em',
              boxShadow: '0 2px 8px rgba(232,144,154,0.25)',
              transition: 'transform 0.15s ease, box-shadow 0.15s ease',
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(-2px)';
              (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 6px 16px rgba(232,144,154,0.35)';
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(0)';
              (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 2px 8px rgba(232,144,154,0.25)';
            }}
            onClick={() => navigate('/punch-out', { state: { processName: schedule.processName } })}
          >
            <i className="bi bi-box-arrow-right" style={{ fontSize: '1.15rem' }}></i>
            Punch Out
          </button>
        </div>
      </div>
    </MobileLayout>
  );
};

export default ScheduleDetailScreen;