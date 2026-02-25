// src/components/ScheduleCard.tsx
import React from 'react';
import { Schedule } from '../data/mockData';

interface Props {
  schedule: Schedule;
  onClick: (schedule: Schedule) => void;
}

const statusConfig: Record<Schedule['status'], { label: string; cls: string; icon: string }> = {
  new: { label: 'New', cls: 'badge-new', icon: 'bi-plus-circle-fill' },
  active: { label: 'Active', cls: 'badge-active', icon: 'bi-clock-fill' },
  completed: { label: 'Completed', cls: 'badge-completed', icon: 'bi-check-circle-fill' },
};

const ScheduleCard: React.FC<Props> = ({ schedule, onClick }) => {
  const cfg = statusConfig[schedule.status];
  return (
    <div className="schedule-card" onClick={() => onClick(schedule)}>
      <div className="d-flex justify-content-between align-items-start">
        <div>
          <div className="schedule-id">{schedule.id}</div>
          <div className="schedule-process">{schedule.processName}</div>
          <div className="schedule-date">
            <i className="bi bi-calendar3 me-1"></i>
            {schedule.createdDate}
          </div>
        </div>
        <span className={`status-badge ${cfg.cls}`}>
          <i className={`bi ${cfg.icon} me-1`}></i>
          {cfg.label}
        </span>
      </div>
      <div className="card-arrow">
        <i className="bi bi-chevron-right"></i>
      </div>
    </div>
  );
};

export default ScheduleCard;
