import * as yup from 'yup';

const labelEnum = ['bug', 'feature', 'improvement', 'documentation', 'urgent'] as const;

export const taskSchema = yup.object().shape({
  title: yup.string().required('Title is required').max(500, 'Title is too long').trim(),
  description: yup.string().max(5000, 'Description is too long').optional(),
  priority: yup.string().oneOf(['low', 'medium', 'high', 'urgent'], 'Invalid priority').default('medium'),
  labels: yup.array().of(yup.string().oneOf(labelEnum).defined()).default([]),
  dueDate: yup.string().optional(),
  columnId: yup.string().required('Column is required'),
  assignee: yup.string().optional(),
});

export type TaskFormData = {
  title: string;
  description?: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  labels: string[];
  dueDate?: string;
  columnId: string;
  assignee?: string;
};
