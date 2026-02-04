import { useAppSelector } from '../store/store';
import { BoardRole } from '../services/api/types';

export const useBoardPermissions = () => {
  const { activeBoard } = useAppSelector((state) => state.board);
  const role = activeBoard?.myRole;

  const isOwner = role === BoardRole.OWNER;
  const isAdmin = role === BoardRole.ADMIN;
  const isMember = role === BoardRole.MEMBER;
  const isViewer = role === BoardRole.VIEWER;

  // Matrix Implementation
  const canCreateTask = isOwner || isAdmin || isMember;
  const canUpdateTask = isOwner || isAdmin || isMember;
  const canDeleteTask = isOwner || isAdmin || isMember;
  
  const canManageMembers = isOwner || isAdmin;
  const canDeleteBoard = isOwner;
  const canUpdateBoard = isOwner || isAdmin;


  const canManageColumns = isOwner || isAdmin;
  

  const canComment = isOwner || isAdmin || isMember;

  return {
    role,
    isOwner,
    isAdmin,
    isMember,
    isViewer,
    canCreateTask,
    canUpdateTask,
    canDeleteTask,
    canManageMembers,
    canDeleteBoard,
    canUpdateBoard,
    canManageColumns,
    canComment,
  };
};
