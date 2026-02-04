import { DragEndEvent, DragStartEvent, SensorDescriptor, SensorOptions } from '@dnd-kit/core';
import type { Task as ApiTask, Column as ApiColumn, Board as ApiBoard, User as ApiUser } from './services/api/types';

// ==========================================
// RE-EXPORT API TYPES AS PRIMARY TYPES
// ==========================================
export type Task = ApiTask;
export type Column = ApiColumn;
export type Board = ApiBoard;
export type User = ApiUser;

// ==========================================
// LABEL TYPES
// ==========================================

export enum LabelType {
  BUG = 'bug',
  FEATURE = 'feature',
  IMPROVEMENT = 'improvement',
  DOCUMENTATION = 'documentation',
  URGENT = 'urgent',
}

export enum Priority {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
  URGENT = 'urgent',
}

// ==========================================
// BOARD STATE
// ==========================================

export interface BoardState {
  columns: Column[];
  tasks: Task[];
}


export interface BoardEntity {
  id: string;
  title: string;
  columnIds: string[];
  taskIds: string[]; // Or we can rely on task.boardId
}

// ==========================================
// FORM TYPES
// ==========================================

export interface TaskFormData {
  title: string;
  description: string;
  dueDate: string;
  priority: Priority;
  labels: LabelType[];
  columnId: string;
}

// ==========================================
// DRAG AND DROP TYPES
// ==========================================

// Imported from @dnd-kit/core

// ==========================================
// MODAL TYPES
// ==========================================

export type ModalMode = 'create' | 'edit' | 'createColumn' | 'deleteTask' | null;

export interface ModalState {
  mode: ModalMode;
  taskId: string | null;
  defaultColumnId?: string;
}

// ==========================================
// VIEW TYPES
// ==========================================

export type ViewMode = 'board' | 'list';

export type SortOption = 'manual' | 'date' | 'priority' | 'title';

// ==========================================
// UTILITY TYPES
// ==========================================

export type ColumnTheme = {
  bg: string;
  border: string;
  text: string;
  badge: string;
  icon: string;
  label: string;
  button: string;
  swatch: string;
  customHex?: string;
};

export type SortComparator = (a: Task, b: Task) => number;

// ==========================================
// COMPONENT PROPS
// ==========================================

// UI Components
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'outline' | 'black';
  size?: 'sm' | 'md' | 'lg';
}

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options: SelectOption[];
}

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  title?: string;
}

// Domain Components
export interface ColumnProps {
  id: string;
  title: string;
  color?: string;
  tasks: Task[];
  overdueTaskIds: Set<string>;
  onTaskClick?: (taskId: string, columnId: string) => void;
  onUpdate?: (id: string, title: string) => void;
  onDelete?: (id: string) => void;
  onAddTask: (columnId: string) => void;
  sortBy?: SortOption;
  filterText?: string;
}

export interface ColumnFormProps {
  onSubmit: (title: string, color: string) => void;
  onCancel: () => void;
}

export interface ColumnFormData {
  title: string;
  color: string; // keyof typeof COLUMN_COLOR_VARIANTS is strictly 'string' in form data processing usually, but implies a constraint.
}

export interface TaskCardProps {
  task: Task;
  isOverdue: boolean;
  onClick: (taskId: string) => void;
}

export interface TaskCardInnerProps {
  task: Task;
  isOverdue: boolean;
  onClick?: () => void;
  style?: React.CSSProperties;
  className?: string;
  isOverlay?: boolean;
}

export interface TaskFormProps {
  onSubmit: (data: TaskFormData) => void;
  onCancel: () => void;
  onDelete?: () => void;
  defaultValues?: Partial<Task>;
  submitLabel?: string;
}

export interface PriorityBadgeProps {
  priority: Priority;
}

export interface LabelBadgeProps {
  label: LabelType;
}

// ==========================================
// FEATURE COMPONENTS
// ==========================================

export interface BoardViewProps {
  tasksByColumn: { column: Column; tasks: Task[] }[];
  overdueTaskIds: Set<string>;
  activeTask: Task | null;
  sensors: SensorDescriptor<SensorOptions>[]; 
  onDragStart: (event: DragStartEvent) => void;
  onDragEnd: (event: DragEndEvent) => void;
  onDragCancel: () => void;
  onTaskClick: (taskId: string) => void;
  onAddTask: (columnId: string) => void;
  onUpdateColumn: (id: string, title: string) => void;
  onDeleteColumn: (id: string) => void;
}

export interface BoardToolbarProps {
  filterText: string;
  onFilterChange: (text: string) => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  onAddColumn: () => void;
}

// ==========================================
// ERROR BOUNDARY TYPES
// ==========================================

export interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

export interface ErrorBoundaryProps {
  children: React.ReactNode;
}
