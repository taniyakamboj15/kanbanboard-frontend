import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../store/store';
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
    dispatch(fetchBoards());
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

  const switchBoard = (board: typeof boards[0]) => {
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
