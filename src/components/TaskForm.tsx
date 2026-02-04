import { useForm, Resolver } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { Task } from '../types';
import { taskSchema, TaskFormData } from '../validators/task.validator';
import { Button } from './Button';
import { Select } from './Select';
import { Input } from './Input';
import { LABEL_OPTIONS, PRIORITY_OPTIONS } from '../constants/componentConfig';
import { UI_TEXT } from '../constants';
import { TaskComments } from './TaskComments';
import { useBoardPermissions } from '../hooks/useBoardPermissions';
import Icons from '../assets/icons';

interface TaskFormProps {
  onSubmit: (data: Omit<TaskFormData, 'columnId' | 'assignee'>) => Promise<void> | void;
  onCancel: () => void;
  onDelete?: () => void;
  defaultValues?: Partial<Task>;
  submitLabel?: string;
}

export const TaskForm = ({
  onSubmit,
  onCancel,
  onDelete,
  defaultValues,
  submitLabel = UI_TEXT.GLOBAL.create('Task'),
}: TaskFormProps) => {
  const isEditing = Boolean(defaultValues?._id);
  const taskId = defaultValues?._id;
  const boardId = defaultValues?.boardId;
  
  // Get permissions
  const { canUpdateTask, canDeleteTask, isViewer } = useBoardPermissions();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<TaskFormData>({
    resolver: yupResolver(taskSchema) as unknown as Resolver<TaskFormData>,
    defaultValues: {
      title: defaultValues?.title || '',
      description: defaultValues?.description || '',
      dueDate: defaultValues?.dueDate || '',
      priority: defaultValues?.priority || 'medium',
      labels: defaultValues?.labels || [],
      columnId: defaultValues?.columnId || '',
    },
  });

  const handleFormSubmit = async (data: TaskFormData) => {
    
    const { columnId, assignee, ...taskData } = data;
    
    // Sanitize data
    const sanitizedData = {
      ...taskData,
      dueDate: taskData.dueDate || undefined,
      description: taskData.description || undefined,
    };

    await onSubmit(sanitizedData);
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
        <div>
          <label htmlFor="title" className="block text-sm font-semibold text-slate-700 mb-1 ml-1">
            {UI_TEXT.TASK.TITLE_LABEL} <span className="text-red-500">*</span>
          </label>
          <Input
            id="title"
            placeholder={UI_TEXT.TASK.TITLE_PLACEHOLDER}
            {...register('title')}
            error={errors.title?.message}
          />
        </div>

        <div>
          <label htmlFor="description" className="block text-sm font-semibold text-slate-700 mb-1 ml-1">
            {UI_TEXT.TASK.DESCRIPTION_LABEL}
          </label>
          <textarea
            id="description"
            rows={3}
            placeholder={UI_TEXT.TASK.DESCRIPTION_PLACEHOLDER}
            {...register('description')}
            className="w-full px-4 py-2 bg-white text-slate-900 border border-slate-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all placeholder:text-slate-400 resize-none text-sm leading-relaxed"
          />
          {errors.description && (
            <p className="mt-1 text-xs font-medium text-red-500 ml-1">{errors.description.message}</p>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col">
            <label htmlFor="dueDate" className="block text-sm font-semibold text-slate-700 mb-1 ml-1">
              {UI_TEXT.TASK.DUE_DATE_LABEL}
            </label>
            <input
              id="dueDate"
              type="date"
              min={new Date().toISOString().split('T')[0]}
              {...register('dueDate')}
              className="w-full px-4 py-2 bg-white text-slate-900 border border-slate-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all font-medium text-sm [color-scheme:light]"
            />
          </div>

          <div className="flex flex-col">
            <Select
              label={UI_TEXT.TASK.PRIORITY_LABEL}
              id="priority"
              {...register('priority')}
              options={PRIORITY_OPTIONS.map((opt) => ({
                value: opt,
                label: opt.charAt(0).toUpperCase() + opt.slice(1),
              }))}
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2 ml-1">{UI_TEXT.TASK.LABELS_LABEL}</label>
          <div className="flex flex-wrap gap-2">
            {LABEL_OPTIONS.map((label) => (
              <label key={label} className="relative cursor-pointer group">
                <input type="checkbox" value={label} {...register('labels')} className="peer sr-only" />
                <span className="inline-block px-2.5 py-1.5 rounded-lg text-xs font-semibold border bg-slate-50 border-slate-200 text-slate-600 peer-checked:bg-blue-600 peer-checked:text-white peer-checked:border-blue-600 transition-all duration-200 select-none hover:bg-slate-100 peer-checked:hover:bg-blue-700 shadow-sm group-active:scale-95">
                  {label}
                </span>
              </label>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-slate-100">
          {onDelete && canDeleteTask && (
            <Button
              type="button"
              variant="outline"
              onClick={onDelete}
              className="text-red-500 hover:text-red-700 hover:bg-red-50 px-2 py-2 border-transparent rounded-xl transition-all shadow-sm active:scale-90"
              title={UI_TEXT.TASK.DELETE_TITLE}
            >
              <Icons.Trash className="w-5 h-5" />
            </Button>
          )}
          <div className="flex space-x-3 ml-auto">
            <Button
              variant="outline"
              onClick={onCancel}
              type="button"
              className="hover:bg-slate-50 text-slate-600 border-slate-200 shadow-sm"
            >
              {isViewer ? 'Close' : UI_TEXT.GLOBAL.CANCEL}
            </Button>
            {canUpdateTask && (
              <Button type="submit" variant="black" disabled={isSubmitting || isViewer} className="shadow-lg shadow-slate-900/10">
                {isSubmitting ? 'Saving...' : submitLabel}
              </Button>
            )}
          </div>
        </div>
      </form>

      {isEditing && taskId && boardId && (
        <TaskComments taskId={taskId} boardId={boardId} />
      )}
    </div>
  );
};
