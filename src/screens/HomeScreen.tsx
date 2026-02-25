// src/screens/HomeScreen.tsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import MobileLayout from '../components/Layout/MobileLayout';
import ScheduleCard from '../components/ScheduleCard';
import { SCHEDULES, Schedule } from '../data/mockData';

const HomeScreen: React.FC = () => {
  const navigate = useNavigate();

  // B → L: all card clicks go to Schedule Detail
  const handleCardClick = (schedule: Schedule) => {
    navigate('/schedule-detail', { state: { schedule } });
  };

  // B → F: Create New goes to Select Process
  const handleCreateNew = () => {
    navigate('/select-process');
  };

  return (
    <MobileLayout>
      <div className="screen-inner">
        <button className="btn btn-create w-100 mb-4" onClick={handleCreateNew}>
          <i className="bi bi-plus-lg me-2"></i>
          Create New Schedule
        </button>

        <div className="section-title mb-3">
          <i className="bi bi-calendar2-week-fill me-2"></i>Schedules
        </div>

        <div className="schedules-list">
          {SCHEDULES.map((s) => (
            <ScheduleCard key={s.id} schedule={s} onClick={handleCardClick} />
          ))}
        </div>
      </div>
    </MobileLayout>
  );
};

export default HomeScreen;