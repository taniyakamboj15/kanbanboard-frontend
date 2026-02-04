export interface ApiResponse<T = unknown> {
  success: boolean;
  message: string;
  data: T;
}

export interface ApiError {
  success: false;
  message: string;
  errors?: Array<{
    field: string;
    message: string;
  }>;
}

export interface User {
  _id: string;
  name: string;
  email: string;
  role: string;
  isVerified: boolean;
  createdAt: string;
}

export enum BoardRole {
  OWNER = 'OWNER',
  ADMIN = 'ADMIN',
  MEMBER = 'MEMBER',
  VIEWER = 'VIEWER',
}

export interface Board {
  _id: string;
  title: string;
  description?: string;
  owner: string;
  isTemplate: boolean;
  createdAt: string;
  updatedAt: string;
  myRole?: BoardRole;
}

export interface Column {
  _id: string;
  title: string;
  color?: string;
  boardId: string;
  position: number;
  maxTasks?: number;
  createdAt: string;
}

export interface Task {
  _id: string;
  title: string;
  description?: string;
  columnId: string;
  boardId: string;
  position: number;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  labels: string[];
  dueDate?: string;
  assignee?: string;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface Comment {
  _id: string;
  taskId: string;
  boardId: string;
  userId: string;
  content: string;
  mentions: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Activity {
  _id: string;
  boardId: string;
  userId: string;
  activityType: string;
  entityType: string;
  entityId?: string;
  metadata?: Record<string, unknown>;
  createdAt: string;
}

export interface BoardMember {
  _id: string;
  boardId: string;
  userId: string | User;
  role: 'OWNER' | 'ADMIN' | 'MEMBER' | 'VIEWER';
  invitedBy: string;
  joinedAt: string;
}
