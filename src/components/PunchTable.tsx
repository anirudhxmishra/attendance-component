// src/components/PunchTable.tsx
import React from 'react';
import { PUNCH_RECORDS } from '../data/mockData';

const PunchTable: React.FC = () => {
  return (
    <div className="punch-table-wrapper">
      <div className="section-title mb-2">
        <i className="bi bi-people-fill me-2"></i>List of Punched In Employees
      </div>
      <div className="table-responsive">
        <table className="table table-custom mb-0">
          <thead>
            <tr>
              <th>Emp ID</th>
              <th>Name</th>
              <th>Date &amp; Time</th>
            </tr>
          </thead>
          <tbody>
            {PUNCH_RECORDS.map((rec) => (
              <tr key={rec.id}>
                <td className="emp-id">{rec.id}</td>
                <td>{rec.name}</td>
                <td className="datetime">{rec.dateTime}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PunchTable;
