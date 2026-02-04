import * as yup from 'yup';

export const boardSchema = yup.object().shape({
  title: yup.string().required('Board name is required').min(1, 'Board name is required').max(200, 'Board name is too long').trim(),
  description: yup.string().max(1000, 'Description is too long').optional(),
});

export const columnSchema = yup.object().shape({
  title: yup.string().required('Column name is required').min(1, 'Column name is required').max(100, 'Column name is too long').trim(),
  color: yup.string().optional(),
  maxTasks: yup.number().positive('Must be a positive number').integer('Must be a whole number').optional(),
});

export type BoardFormData = {
  title: string;
  description?: string;
};

export type ColumnFormData = {
  title: string;
  color?: string;
  maxTasks?: number;
};
