import { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../store/store';
import {
  fetchColumns,
  fetchTasks,
  createColumn,
  updateColumn as updateColumnAction,
  deleteColumn as deleteColumnAction,
  createTask,
  updateTask,
  moveTask,
  deleteTask,
  optimisticMoveTask,
} from '../../store/reducers/boardSlice';
import { DragEndEvent, DragStartEvent, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { TaskFormData } from '../../validators/task.validator';

type ModalState = 
  | { mode: 'idle' }
  | { mode: 'create'; defaultColumnId: string }
  | { mode: 'edit'; taskId: string }
  | { mode: 'createColumn' }
  | { mode: 'deleteTask'; taskId: string };

export const useKanbanController = () => {
  const dispatch = useAppDispatch();
  const { activeBoard, columns, tasks, isLoading } = useAppSelector((state) => state.board);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [modalState, setModalState] = useState<ModalState>({ mode: 'idle' });
  const [filterText, setFilterText] = useState('');
  const [sortBy, setSortBy] = useState<'priority' | 'date' | 'title' | 'manual'>('manual');

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  useEffect(() => {
    if (activeBoard) {
      dispatch(fetchColumns(activeBoard._id));
      dispatch(fetchTasks(activeBoard._id));
    }
  }, [activeBoard, dispatch]);

  // Filter and sort tasks
  const filteredTasks = tasks.filter(task => {
    if (!filterText) return true;
    const searchLower = filterText.toLowerCase();
    return (
      task.title.toLowerCase().includes(searchLower) ||
      task.description?.toLowerCase().includes(searchLower)
    );
  });

  const getPriorityWeight = (p: string) => {
    switch (p) {
      case 'urgent': return 4;
      case 'high': return 3;
      case 'medium': return 2;
      case 'low': return 1;
      default: return 0;
    }
  };

  const sortedTasks = [...filteredTasks].sort((a, b) => {
    switch (sortBy) {
      case 'priority':
        return getPriorityWeight(b.priority) - getPriorityWeight(a.priority); // Descending priority
      case 'date':
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime(); // Ascending date
      case 'title':
        return a.title.localeCompare(b.title);
      case 'manual':
      default:
        // Tasks are usually already sorted by position from backend, 
        // but explicit sort helps if optimistic updates mess it up
        return a.position - b.position;
    }
  });

  const tasksByColumn = columns.map((column) => ({
    column,
    tasks: sortedTasks.filter(t => t.columnId === column._id),
  }));

  const editingTask = modalState.mode === 'edit' 
    ? tasks.find(t => t._id === modalState.taskId) 
    : null;

  const activeTask = activeId ? tasks.find(t => t._id === activeId) || null : null;

  const overdueTaskIds = new Set(
    tasks
      .filter(t => t.dueDate && new Date(t.dueDate) < new Date())
      .map(t => t._id)
  );

  const onDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id as string);
  };

  const onDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveId(null);

    if (!over || !activeBoard) return;

    const taskId = active.id as string;
    let targetColumnId = over.id as string;

    // Resolve target column if dropped over a task
    const overTask = tasks.find(t => t._id === targetColumnId);
    if (overTask) {
      targetColumnId = overTask.columnId;
    }

    const task = tasks.find((t) => t._id === taskId);
    if (!task) return;

    if (task.columnId !== targetColumnId) {
      dispatch(optimisticMoveTask({ taskId, targetColumnId }));

      try {
        await dispatch(
          moveTask({
            boardId: activeBoard._id,
            taskId,
            data: { targetColumnId },
          })
        ).unwrap();
      } catch (error) {
        dispatch(fetchTasks(activeBoard._id));
      }
    }
  };

  const handleDragCancel = () => {
    setActiveId(null);
  };

  const handleOpenCreateModal = (columnId: string) => {
    setModalState({ mode: 'create', defaultColumnId: columnId });
  };

  const handleOpenEditModal = (taskId: string) => {
    setModalState({ mode: 'edit', taskId });
  };

  const handleCloseModal = () => {
    setModalState({ mode: 'idle' });
  };

  const handleOpenAddColumnModal = () => {
    setModalState({ mode: 'createColumn' });
  };

  const handleCreateColumn = async (title: string, color: string) => {
    if (!activeBoard) return;
    await dispatch(createColumn({ boardId: activeBoard._id, data: { title, color } })).unwrap();
    handleCloseModal();
  };

  const handleCreateTask = async (taskData: Omit<TaskFormData, 'columnId' | 'assignee'>) => {
    if (!activeBoard || modalState.mode !== 'create') return;
    await dispatch(
      createTask({
        boardId: activeBoard._id,
        data: {
          ...taskData,
          columnId: modalState.defaultColumnId,
          labels: taskData.labels || [],
        },
      })
    ).unwrap();
    handleCloseModal();
  };

  const handleUpdateTask = async (taskData: Partial<Omit<TaskFormData, 'columnId' | 'assignee'>>) => {
    if (!activeBoard || modalState.mode !== 'edit') return;
    await dispatch(
      updateTask({
        boardId: activeBoard._id,
        taskId: modalState.taskId,
        data: {
          ...taskData,
          labels: taskData.labels || undefined,
        },
      })
    ).unwrap();
    handleCloseModal();
  };

  const handleDeleteTask = () => {
    if (modalState.mode === 'edit') {
      setModalState({ mode: 'deleteTask', taskId: modalState.taskId });
    }
  };

  const confirmDeleteTask = async () => {
    if (!activeBoard || modalState.mode !== 'deleteTask') return;
    await dispatch(deleteTask({ boardId: activeBoard._id, taskId: modalState.taskId })).unwrap();
    handleCloseModal();
  };

  const updateColumn = async (columnId: string, title: string) => {
    if (!activeBoard) return;
    await dispatch(updateColumnAction({ boardId: activeBoard._id, columnId, data: { title } })).unwrap();
  };

  const deleteColumn = async (columnId: string) => {
    if (!activeBoard) return;
    await dispatch(deleteColumnAction({ boardId: activeBoard._id, columnId })).unwrap();
  };

  return {
    activeBoard,
    columns,
    tasks,
    isLoading,
    activeId,
    modalState,
    sensors,
    overdueTaskIds,
    editingTask,
    tasksByColumn,
    activeTask,
    filterText,
    setFilterText,
    sortBy,
    setSortBy,
    handleOpenCreateModal,
    handleOpenEditModal,
    handleCloseModal,
    handleOpenAddColumnModal,
    handleCreateColumn,
    handleCreateTask,
    handleUpdateTask,
    handleDeleteTask,
    onDragStart,
    onDragEnd,
    handleDragCancel,
    updateColumn,
    deleteColumn,
    confirmDeleteTask,
  };
};
