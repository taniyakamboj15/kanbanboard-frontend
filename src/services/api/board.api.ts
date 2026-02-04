import { apiClient } from './client';
import { ApiResponse, Board, BoardMember } from './types';
import { AxiosResponse } from 'axios';

export interface CreateBoardInput {
  title: string;
  description?: string;
  isTemplate?: boolean;
}

export interface UpdateBoardInput {
  title?: string;
  description?: string;
}

export interface AddMemberInput {
  email: string;
  role: 'ADMIN' | 'MEMBER' | 'VIEWER';
}

export const boardApi = {
  getBoards: async (): Promise<AxiosResponse<ApiResponse<Board[]>>> => {
    return apiClient.get('/boards');
  },

  getBoard: async (boardId: string): Promise<AxiosResponse<ApiResponse<Board>>> => {
    return apiClient.get(`/boards/${boardId}`);
  },

  createBoard: async (data: CreateBoardInput): Promise<AxiosResponse<ApiResponse<Board>>> => {
    return apiClient.post('/boards', data);
  },

  updateBoard: async (boardId: string, data: UpdateBoardInput): Promise<AxiosResponse<ApiResponse<Board>>> => {
    return apiClient.put(`/boards/${boardId}`, data);
  },

  deleteBoard: async (boardId: string): Promise<AxiosResponse<ApiResponse<{ message: string }>>> => {
    return apiClient.delete(`/boards/${boardId}`);
  },

  restoreBoard: async (boardId: string): Promise<AxiosResponse<ApiResponse<Board>>> => {
    return apiClient.post(`/boards/${boardId}/restore`);
  },

  getBoardMembers: async (boardId: string): Promise<AxiosResponse<ApiResponse<BoardMember[]>>> => {
    return apiClient.get(`/boards/${boardId}/members`);
  },

  addMember: async (boardId: string, data: AddMemberInput): Promise<AxiosResponse<ApiResponse<BoardMember>>> => {
    return apiClient.post(`/boards/${boardId}/members`, data);
  },

  removeMember: async (boardId: string, memberId: string): Promise<AxiosResponse<ApiResponse<{ message: string }>>> => {
    return apiClient.delete(`/boards/${boardId}/members/${memberId}`);
  },

  updateMemberRole: async (
    boardId: string,
    memberId: string,
    role: string
  ): Promise<AxiosResponse<ApiResponse<BoardMember>>> => {
    return apiClient.put(`/boards/${boardId}/members/${memberId}`, { role });
  },
};
