import { apiClient } from './client';
import { ApiResponse, Comment } from './types';
import { AxiosResponse } from 'axios';

export interface CreateCommentInput {
  content: string;
}

export interface UpdateCommentInput {
  content: string;
}

export const commentApi = {
  getComments: async (boardId: string, taskId: string): Promise<AxiosResponse<ApiResponse<Comment[]>>> => {
    return apiClient.get(`/boards/${boardId}/tasks/${taskId}/comments`);
  },

  createComment: async (
    boardId: string,
    taskId: string,
    data: CreateCommentInput
  ): Promise<AxiosResponse<ApiResponse<Comment>>> => {
    return apiClient.post(`/boards/${boardId}/tasks/${taskId}/comments`, data);
  },

  updateComment: async (
    boardId: string,
    taskId: string,
    commentId: string,
    data: UpdateCommentInput
  ): Promise<AxiosResponse<ApiResponse<Comment>>> => {
    return apiClient.put(`/boards/${boardId}/tasks/${taskId}/comments/${commentId}`, data);
  },

  deleteComment: async (
    boardId: string,
    taskId: string,
    commentId: string
  ): Promise<AxiosResponse<ApiResponse<{ message: string }>>> => {
    return apiClient.delete(`/boards/${boardId}/tasks/${taskId}/comments/${commentId}`);
  },
};
