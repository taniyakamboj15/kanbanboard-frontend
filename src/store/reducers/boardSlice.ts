import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { boardApi, CreateBoardInput, UpdateBoardInput } from '../../services/api/board.api';
import {  columnApi, CreateColumnInput, UpdateColumnInput } from '../../services/api/column.api';
import { taskApi, CreateTaskInput, UpdateTaskInput, MoveTaskInput } from '../../services/api/task.api';
import { Board, Column, Task } from '../../services/api/types';
import toast from 'react-hot-toast';

interface BoardState {
  boards: Board[];
  activeBoard: Board | null;
  columns: Column[];
  tasks: Task[];
  isLoading: boolean;
  error: string | null;
}

const initialState: BoardState = {
  boards: [],
  activeBoard: null,
  columns: [],
  tasks: [],
  isLoading: false,
  error: null,
};

// Helper to safely serialize error
const serializeError = (error: unknown) => {
  if (error && typeof error === 'object' && 'response' in error) {
    const axiosError = error as { response?: { data?: unknown } };
    if (axiosError.response?.data) {
      return axiosError.response.data;
    }
  }
  if (error && typeof error === 'object' && 'message' in error) {
    return (error as { message: string }).message;
  }
  return 'An unknown error occurred';
};

export const fetchBoards = createAsyncThunk(
  'board/fetchBoards',
  async (_, { rejectWithValue }) => {
    try {
      const response = await boardApi.getBoards();
      return response.data.data;
    } catch (error: unknown) {
      return rejectWithValue(serializeError(error));
    }
  }
);

export const fetchBoard = createAsyncThunk(
  'board/fetchBoard',
  async (boardId: string, { rejectWithValue }) => {
    try {
      const response = await boardApi.getBoard(boardId);
      return response.data.data;
    } catch (error: unknown) {
      return rejectWithValue(serializeError(error));
    }
  }
);

export const createBoard = createAsyncThunk(
  'board/createBoard',
  async (data: CreateBoardInput, { rejectWithValue }) => {
    try {
      const response = await boardApi.createBoard(data);
      console.log('🆕 Board Created Response:', response.data.data);
      return response.data.data;
    } catch (error: unknown) {
      return rejectWithValue(serializeError(error));
    }
  }
);

export const updateBoard = createAsyncThunk(
  'board/updateBoard',
  async ({ boardId, data }: { boardId: string; data: UpdateBoardInput }, { rejectWithValue }) => {
    try {
      const response = await boardApi.updateBoard(boardId, data);
      return response.data.data;
    } catch (error: unknown) {
      return rejectWithValue(serializeError(error));
    }
  }
);

export const deleteBoard = createAsyncThunk(
  'board/deleteBoard',
  async (boardId: string, { rejectWithValue }) => {
    try {
      await boardApi.deleteBoard(boardId);
      return boardId;
    } catch (error: unknown) {
      return rejectWithValue(serializeError(error));
    }
  }
);

export const fetchColumns = createAsyncThunk(
  'board/fetchColumns',
  async (boardId: string, { rejectWithValue }) => {
    try {
      const response = await columnApi.getColumns(boardId);
      return response.data.data;
    } catch (error: unknown) {
      return rejectWithValue(serializeError(error));
    }
  }
);

export const createColumn = createAsyncThunk(
  'board/createColumn',
  async ({ boardId, data }: { boardId: string; data: CreateColumnInput }, { rejectWithValue }) => {
    try {
      const response = await columnApi.createColumn(boardId, data);
      return response.data.data;
    } catch (error: unknown) {
      return rejectWithValue(serializeError(error));
    }
  }
);

export const updateColumn = createAsyncThunk(
  'board/updateColumn',
  async ({ boardId, columnId, data }: { boardId: string; columnId: string; data: UpdateColumnInput }, { rejectWithValue }) => {
    try {
      const response = await columnApi.updateColumn(boardId, columnId, data);
      return response.data.data;
    } catch (error: unknown) {
      return rejectWithValue(serializeError(error));
    }
  }
);

export const deleteColumn = createAsyncThunk(
  'board/deleteColumn',
  async ({ boardId, columnId }: { boardId: string; columnId: string }, { rejectWithValue }) => {
    try {
      await columnApi.deleteColumn(boardId, columnId);
      return columnId;
    } catch (error: unknown) {
      return rejectWithValue(serializeError(error));
    }
  }
);

export const fetchTasks = createAsyncThunk(
  'board/fetchTasks',
  async (boardId: string, { rejectWithValue }) => {
    try {
      const response = await taskApi.getTasks(boardId);
      return response.data.data;
    } catch (error: unknown) {
      return rejectWithValue(serializeError(error));
    }
  }
);

export const createTask = createAsyncThunk(
  'board/createTask',
  async ({ boardId, data }: { boardId: string; data: CreateTaskInput }, { rejectWithValue }) => {
    try {
      const response = await taskApi.createTask(boardId, data);
      return response.data.data;
    } catch (error: unknown) {
      return rejectWithValue(serializeError(error));
    }
  }
);

export const updateTask = createAsyncThunk(
  'board/updateTask',
  async ({ boardId, taskId, data }: { boardId: string; taskId: string; data: UpdateTaskInput }, { rejectWithValue }) => {
    try {
      const response = await taskApi.updateTask(boardId, taskId, data);
      return response.data.data;
    } catch (error: unknown) {
      return rejectWithValue(serializeError(error));
    }
  }
);

export const moveTask = createAsyncThunk(
  'board/moveTask',
  async ({ boardId, taskId, data }: { boardId: string; taskId: string; data: MoveTaskInput }, { rejectWithValue }) => {
    try {
      const response = await taskApi.moveTask(boardId, taskId, data);
      return response.data.data;
    } catch (error: unknown) {
      return rejectWithValue(serializeError(error));
    }
  }
);

export const deleteTask = createAsyncThunk(
  'board/deleteTask',
  async ({ boardId, taskId }: { boardId: string; taskId: string }, { rejectWithValue }) => {
    try {
      await taskApi.deleteTask(boardId, taskId);
      return taskId;
    } catch (error: unknown) {
      return rejectWithValue(serializeError(error));
    }
  }
);

const boardSlice = createSlice({
  name: 'board',
  initialState,
  reducers: {
    setActiveBoard: (state, action: PayloadAction<Board>) => {
      state.activeBoard = action.payload;
      // Save to localStorage for persistence across refreshes
      localStorage.setItem('activeBoardId', action.payload._id);
    },
    clearBoardData: (state) => {
      state.columns = [];
      state.tasks = [];
      state.activeBoard = null;
    },
    optimisticMoveTask: (state, action: PayloadAction<{ taskId: string; targetColumnId: string }>) => {
      const task = state.tasks.find(t => t._id === action.payload.taskId);
      if (task) {
        task.columnId = action.payload.targetColumnId;
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchBoards.fulfilled, (state, action) => {
        state.boards = action.payload;
        state.isLoading = false;
      })
      .addCase(fetchBoard.fulfilled, (state, action) => {
        state.activeBoard = action.payload;
        state.isLoading = false;
      })
      .addCase(createBoard.fulfilled, (state, action) => {
        state.boards.push(action.payload);
        state.activeBoard = action.payload;
        toast.success('Board created');
      })
      .addCase(updateBoard.fulfilled, (state, action) => {
        const index = state.boards.findIndex(b => b._id === action.payload._id);
        if (index !== -1) {
          state.boards[index] = action.payload;
        }
        if (state.activeBoard?._id === action.payload._id) {
          state.activeBoard = action.payload;
        }
        toast.success('Board updated');
      })
      .addCase(deleteBoard.fulfilled, (state, action) => {
        state.boards = state.boards.filter(b => b._id !== action.payload);
        if (state.activeBoard?._id === action.payload) {
          state.activeBoard = state.boards[0] || null;
        }
        toast.success('Board deleted');
      })
      .addCase(fetchColumns.fulfilled, (state, action) => {
        state.columns = action.payload.sort((a, b) => a.position - b.position);
      })
      .addCase(createColumn.fulfilled, (state, action) => {
        state.columns.push(action.payload);
        toast.success('Column created');
      })
      .addCase(updateColumn.fulfilled, (state, action) => {
        const index = state.columns.findIndex(c => c._id === action.payload._id);
        if (index !== -1) {
          state.columns[index] = action.payload;
        }
        toast.success('Column updated');
      })
      .addCase(deleteColumn.fulfilled, (state, action) => {
        state.columns = state.columns.filter(c => c._id !== action.payload);
        toast.success('Column deleted');
      })
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.tasks = action.payload.sort((a, b) => a.position - b.position);
      })
      .addCase(createTask.fulfilled, (state, action) => {
        state.tasks.push(action.payload);
        toast.success('Task created');
      })
      .addCase(updateTask.fulfilled, (state, action) => {
        const index = state.tasks.findIndex(t => t._id === action.payload._id);
        if (index !== -1) {
          state.tasks[index] = action.payload;
        }
        toast.success('Task updated');
      })
      .addCase(moveTask.fulfilled, (state, action) => {
        const index = state.tasks.findIndex(t => t._id === action.payload._id);
        if (index !== -1) {
          state.tasks[index] = action.payload;
        }
      })
      .addCase(deleteTask.fulfilled, (state, action) => {
        state.tasks = state.tasks.filter(t => t._id !== action.payload);
        toast.success('Task deleted');
      });
  },
});

export const { setActiveBoard, clearBoardData, optimisticMoveTask } = boardSlice.actions;
export default boardSlice.reducer;
