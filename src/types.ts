export interface Task {
  id: string;
  title: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
  dueDate?: string;
  category: string;
}

export interface Event {
  id: string;
  title: string;
  start: string;
  end: string;
  location?: string;
  description?: string;
  attendees?: string[];
}

export interface Email {
  id: string;
  subject: string;
  from: string;
  snippet: string;
  date: string;
  isRead: boolean;
  priority: boolean;
  folder: 'inbox' | 'starred' | 'sent' | 'archive' | 'trash';
  isStarred: boolean;
}

export interface DailyBriefing {
  summary: string;
  topPriorities: string[];
  scheduleHighlights: string[];
  aiNudge: string;
}
