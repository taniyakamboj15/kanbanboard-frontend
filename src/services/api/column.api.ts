import { apiClient } from './client';
import { ApiResponse, Column } from './types';
import { AxiosResponse } from 'axios';

export interface CreateColumnInput {
  title: string;
  color?: string;
  maxTasks?: number;
}

export interface UpdateColumnInput {
  title?: string;
  color?: string;
  maxTasks?: number;
}

export const columnApi = {
  getColumns: async (boardId: string): Promise<AxiosResponse<ApiResponse<Column[]>>> => {
    return apiClient.get(`/boards/${boardId}/columns`);
  },

  createColumn: async (boardId: string, data: CreateColumnInput): Promise<AxiosResponse<ApiResponse<Column>>> => {
    return apiClient.post(`/boards/${boardId}/columns`, data);
  },

  updateColumn: async (
    boardId: string,
    columnId: string,
    data: UpdateColumnInput
  ): Promise<AxiosResponse<ApiResponse<Column>>> => {
    return apiClient.put(`/boards/${boardId}/columns/${columnId}`, data);
  },

  deleteColumn: async (boardId: string, columnId: string): Promise<AxiosResponse<ApiResponse<{ message: string }>>> => {
    return apiClient.delete(`/boards/${boardId}/columns/${columnId}`);
  },

  reorderColumns: async (
    boardId: string,
    columnOrders: Array<{ columnId: string; position: number }>
  ): Promise<AxiosResponse<ApiResponse<{ message: string }>>> => {
    return apiClient.put(`/boards/${boardId}/columns/reorder`, { columnOrders });
  },
};
