import { apiClient } from './client';
import { ApiResponse, Task } from './types';
import { AxiosResponse } from 'axios';

export interface CreateTaskInput {
  title: string;
  description?: string;
  columnId: string;
  priority?: 'low' | 'medium' | 'high' | 'urgent';
  labels?: string[];
  dueDate?: string;
  assignee?: string;
}

export interface UpdateTaskInput {
  title?: string;
  description?: string;
  priority?: 'low' | 'medium' | 'high' | 'urgent';
  labels?: string[];
  dueDate?: string;
  assignee?: string;
}

export interface MoveTaskInput {
  targetColumnId: string;
  position?: number;
}

export const taskApi = {
  getTasks: async (boardId: string, filters?: Record<string, unknown>): Promise<AxiosResponse<ApiResponse<Task[]>>> => {
    return apiClient.get(`/boards/${boardId}/tasks`, { params: filters });
  },

  getTask: async (boardId: string, taskId: string): Promise<AxiosResponse<ApiResponse<Task>>> => {
    return apiClient.get(`/boards/${boardId}/tasks/${taskId}`);
  },

  createTask: async (boardId: string, data: CreateTaskInput): Promise<AxiosResponse<ApiResponse<Task>>> => {
    return apiClient.post(`/boards/${boardId}/tasks`, data);
  },

  updateTask: async (boardId: string, taskId: string, data: UpdateTaskInput): Promise<AxiosResponse<ApiResponse<Task>>> => {
    return apiClient.put(`/boards/${boardId}/tasks/${taskId}`, data);
  },

  moveTask: async (boardId: string, taskId: string, data: MoveTaskInput): Promise<AxiosResponse<ApiResponse<Task>>> => {
    return apiClient.patch(`/boards/${boardId}/tasks/${taskId}/move`, data);
  },

  deleteTask: async (boardId: string, taskId: string): Promise<AxiosResponse<ApiResponse<{ message: string }>>> => {
    return apiClient.delete(`/boards/${boardId}/tasks/${taskId}`);
  },

  restoreTask: async (boardId: string, taskId: string): Promise<AxiosResponse<ApiResponse<Task>>> => {
    return apiClient.post(`/boards/${boardId}/tasks/${taskId}/restore`);
  },
};
