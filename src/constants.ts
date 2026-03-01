import { Task, Event, Email } from './types';

export const MOCK_TASKS: Task[] = [
  { id: '1', title: 'Review Q1 Strategy', completed: false, priority: 'high', dueDate: new Date().toISOString(), category: 'Work' },
  { id: '2', title: 'Prepare for Board Meeting', completed: false, priority: 'high', dueDate: new Date().toISOString(), category: 'Work' },
  { id: '3', title: 'Weekly Sync with Design Team', completed: true, priority: 'medium', category: 'Team' },
  { id: '4', title: 'Update Roadmap', completed: false, priority: 'medium', category: 'Product' },
];

export const MOCK_EVENTS: Event[] = [
  { id: '1', title: 'Product Review', start: '2026-03-01T10:00:00Z', end: '2026-03-01T11:00:00Z', location: 'Zoom' },
  { id: '2', title: 'Lunch with Sarah', start: '2026-03-01T12:30:00Z', end: '2026-03-01T13:30:00Z', location: 'The Bistro' },
  { id: '3', title: 'Deep Work Session', start: '2026-03-01T14:00:00Z', end: '2026-03-01T16:00:00Z' },
];

export const MOCK_EMAILS: Email[] = [
  { id: '1', subject: 'Q1 Budget Approval Needed', from: 'Finance Dept', snippet: 'Please review the attached budget for the upcoming quarter...', date: '2026-03-01T08:30:00Z', isRead: false, priority: true, folder: 'inbox', isStarred: false },
  { id: '2', subject: 'New Feature Request: AI Insights', from: 'Product Team', snippet: 'Users are asking for more granular AI insights in the dashboard...', date: '2026-03-01T09:15:00Z', isRead: true, priority: false, folder: 'inbox', isStarred: true },
  { id: '3', subject: 'Weekly Newsletter', from: 'Tech Trends', snippet: 'The latest in AI and productivity tools for this week...', date: '2026-02-28T18:00:00Z', isRead: false, priority: false, folder: 'inbox', isStarred: false },
];
