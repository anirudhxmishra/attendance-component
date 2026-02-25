// src/routes/AppRoutes.tsx
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import HomeScreen from '../screens/HomeScreen';
import SelectProcessScreen from '../screens/SelectProcessScreen';
import PunchScreen from '../screens/PunchScreen';
import ScheduleDetailScreen from '../screens/ScheduleDetailScreen';
import PunchOutScreen from '../screens/PunchOutScreen';

const AppRoutes: React.FC = () => {
  return (
    <Routes>
      <Route path="/"                 element={<HomeScreen />} />
      <Route path="/select-process"   element={<SelectProcessScreen />} />
      <Route path="/schedule-detail"  element={<ScheduleDetailScreen />} />
      <Route path="/punch"            element={<PunchScreen />} />
      <Route path="/punch-out"        element={<PunchOutScreen />} />
    </Routes>
  );
};

export default AppRoutes;