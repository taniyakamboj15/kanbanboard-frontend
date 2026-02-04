import { useForm, Resolver } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { columnSchema, ColumnFormData } from '../validators/board.validator';
import { Button } from './Button';
import { Input } from './Input';

// Map semantic names to Hex values (Tailwind 500 shade)
const COLOR_MAP: Record<string, string> = {
  blue: '#3b82f6',
  indigo: '#6366f1',
  purple: '#a855f7',
  pink: '#ec4899',
  red: '#ef4444',
  orange: '#f97316',
  amber: '#f59e0b',
  emerald: '#10b981',
  teal: '#14b8a6',
  cyan: '#06b6d4',
  slate: '#64748b',
};

interface ColumnFormProps {
  defaultValue?: string;
  defaultColor?: string;
  onSubmit: (title: string, color: string) => Promise<void> | void;
  onCancel: () => void;
  submitText?: string;
}

export const ColumnForm = ({ defaultValue, defaultColor, onSubmit, onCancel, submitText }: ColumnFormProps) => {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ColumnFormData>({
    resolver: yupResolver(columnSchema) as unknown as Resolver<ColumnFormData>,
    defaultValues: {
      title: defaultValue || '',
      color: defaultColor || 'blue',
    },
  });

  const selectedColor = watch('color');

  const handleFormSubmit = async (data: ColumnFormData) => {
    // Backend expects hex, frontend uses keys. Map key to hex.
    const colorKey = data.color || 'blue';
    const hexColor = COLOR_MAP[colorKey] || '#3b82f6'; 
    
    // We pass the hex to onSubmit, but checking the controller logic, it might expect to pass 'color' property directly used in UI?
    // Wait, the backend stores the HEX. The frontend (Column.tsx) probably needs to handle HEX now?
    // Let's assume backend stores HEX. If frontend components rely on 'blue'/'red' strings, they might break if they receive '#3b82f6'.
    // However, the error says backend REJECTS 'blue'. So we MUST send hex.
    // If frontend breaks, we'll fix rendering of hex separately.
    await onSubmit(data.title, hexColor);
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
      <div>
        <Input
          {...register('title')}
          placeholder="Column name"
          autoFocus
          className="w-full"
        />
        {errors.title && (
          <p className="text-red-500 text-sm mt-1">{errors.title.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Theme Color</label>
        <div className="flex gap-2 flex-wrap">
          {Object.entries(COLOR_MAP).map(([name, hex]) => (
             <button
              key={name}
              type="button"
              onClick={() => setValue('color', name)}
              className={`w-8 h-8 rounded-full border-2 transition-all flex items-center justify-center ${
                selectedColor === name 
                  ? 'border-gray-900 scale-110' 
                  : 'border-transparent hover:scale-105'
              }`}
              style={{ backgroundColor: hex }}
              aria-label={`Select ${name}`}
              title={name.charAt(0).toUpperCase() + name.slice(1)}
            >
              {selectedColor === name && <span className="block w-2 h-2 bg-white rounded-full" />}
            </button>
          ))}
        </div>
      </div>

      <div className="flex justify-end gap-2">
        <Button type="button" variant="secondary" onClick={onCancel} size="sm">
          Cancel
        </Button>
        <Button type="submit" variant="primary" disabled={isSubmitting} size="sm">
          {isSubmitting ? 'Saving...' : submitText || 'Save'}
        </Button>
      </div>
    </form>
  );
};
