// src/data/mockData.ts

export interface Schedule {
  id: string;
  processName: string;
  createdDate: string;
  status: 'new' | 'active' | 'completed';
}

export interface PunchRecord {
  id: string;
  name: string;
  dateTime: string;
}

export const SCHEDULES: Schedule[] = [
  {
    id: 'SCH-001',
    processName: 'Assembly Line A',
    createdDate: '2026-02-20',
    status: 'new',
  },
  {
    id: 'SCH-002',
    processName: 'Packaging Unit B',
    createdDate: '2026-02-21',
    status: 'active',
  },
  {
    id: 'SCH-003',
    processName: 'Quality Check C',
    createdDate: '2026-02-22',
    status: 'active',
  },
  {
    id: 'SCH-004',
    processName: 'Welding Station D',
    createdDate: '2026-02-23',
    status: 'completed',
  },
];

export const PROCESSES: string[] = [
  'Assembly Line A',
  'Packaging Unit B',
  'Quality Check C',
  'Welding Station D',
  'Painting Bay E',
  'Dispatch Unit F',
];

export const PUNCH_RECORDS: PunchRecord[] = [
  { id: 'EMP-101', name: 'Rajesh Kumar', dateTime: '2026-02-23 08:02:14' },
  { id: 'EMP-102', name: 'Priya Sharma', dateTime: '2026-02-23 08:07:45' },
  { id: 'EMP-103', name: 'Amit Verma', dateTime: '2026-02-23 08:11:30' },
  { id: 'EMP-104', name: 'Sunita Patel', dateTime: '2026-02-23 08:15:22' },
  { id: 'EMP-105', name: 'Deepak Singh', dateTime: '2026-02-23 08:20:05' },
];
