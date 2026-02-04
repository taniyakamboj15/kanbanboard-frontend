import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../store/store';
import { Board } from '../services/api/types';
import {
  fetchBoards,
  fetchBoard,
  fetchColumns,
  fetchTasks,
  createBoard as createBoardAction,
  deleteBoard as deleteBoardAction,
  setActiveBoard,
} from '../store/reducers/boardSlice';

export const useBoard = () => {
  const dispatch = useAppDispatch();
  const {
    boards,
    activeBoard,
    columns,
    tasks,
    isLoading,
  } = useAppSelector((state) => state.board);

  useEffect(() => {
    dispatch(fetchBoards()).unwrap().then((boards) => {
      // Restore active board from localStorage if available
      const savedBoardId = localStorage.getItem('activeBoardId');
      if (savedBoardId && boards.length > 0) {
        const savedBoard = boards.find(b => b._id === savedBoardId);
        if (savedBoard) {
          dispatch(setActiveBoard(savedBoard));
          dispatch(fetchBoard(savedBoardId));
        } else if (boards[0]) {
          // If saved board not found, select first board
          dispatch(setActiveBoard(boards[0]));
          dispatch(fetchBoard(boards[0]._id));
        }
      } else if (boards[0] && !activeBoard) {
        // No saved board, select first one
        dispatch(setActiveBoard(boards[0]));
        dispatch(fetchBoard(boards[0]._id));
      }
    });
  }, [dispatch]);

  useEffect(() => {
    if (activeBoard) {
      dispatch(fetchColumns(activeBoard._id));
      dispatch(fetchTasks(activeBoard._id));
    }
  }, [activeBoard, dispatch]);

  const createBoard = async (title: string) => {
    await dispatch(createBoardAction({ title })).unwrap();
    await dispatch(fetchBoards());
  };

  const deleteBoard = async (boardId: string) => {
    await dispatch(deleteBoardAction(boardId)).unwrap();
    await dispatch(fetchBoards());
  };

  const switchBoard = (board: Board) => {
    dispatch(setActiveBoard(board));
    dispatch(fetchBoard(board._id));
  };

  return {
    boards,
    activeBoard,
    activeBoardId: activeBoard?._id || null,
    activeBoardTitle: activeBoard?.title || '',
    columns,
    tasks,
    isLoading,
    createBoard,
    deleteBoard,
    setActiveBoard: switchBoard,
  };
};
