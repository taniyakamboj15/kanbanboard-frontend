import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-hot-toast';
import { boardApi } from '../../../services/api/board.api';
import { Modal } from '../../../components/Modal';
import { Input } from '../../../components/Input';
import { Button } from '../../../components/Button';
import { Select } from '../../../components/Select';
import { BoardMember } from '../../../services/api/types';
import { FormLoader } from '../../../components/Loader';

interface ShareBoardModalProps {
  isOpen: boolean;
  onClose: () => void;
  boardId: string;
}

interface InviteFormData {
  email: string;
  role: 'ADMIN' | 'MEMBER' | 'VIEWER';
}

export const ShareBoardModal = ({ isOpen, onClose, boardId }: ShareBoardModalProps) => {
  const [members, setMembers] = useState<BoardMember[]>([]);
  const [isLoadingMembers, setIsLoadingMembers] = useState(false);
  
  const { register, handleSubmit, reset, formState: { isSubmitting, errors } } = useForm<InviteFormData>({
    defaultValues: { role: 'MEMBER' }
  });

  const fetchMembers = async () => {
    try {
      setIsLoadingMembers(true);
      const response = await boardApi.getBoardMembers(boardId);
      setMembers(response.data.data || []);
    } catch (error) {
      toast.error('Failed to load members');
    } finally {
      setIsLoadingMembers(false);
    }
  };

  useEffect(() => {
    if (isOpen && boardId) {
      fetchMembers();
    }
  }, [isOpen, boardId]);

  const onInvite = async (data: InviteFormData) => {
    try {
      await boardApi.addMember(boardId, { email: data.email, role: data.role });
      toast.success('Member invited successfully');
      reset();
      fetchMembers();
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } }; message?: string };
      toast.error(err.response?.data?.message || 'Failed to invite member');
    }
  };

  const onRemoveMember = async (memberId: string) => {
    try {
      await boardApi.removeMember(boardId, memberId);
      toast.success('Member removed');
      setMembers(prev => prev.filter(m => m._id !== memberId));
    } catch (error) {
      toast.error('Failed to remove member');
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Share Board">
      <div className="space-y-6">
        {/* Invite Form */}
        <form onSubmit={handleSubmit(onInvite)} className="flex gap-2 items-start">
          <div className="flex-1">
            <Input
              placeholder="Enter email address"
              {...register('email', { required: 'Email is required' })}
              error={errors.email?.message}
            />
          </div>
          <div className="w-32">
             <Select
              {...register('role')}
              options={[
                { value: 'ADMIN', label: 'Admin' },
                { value: 'MEMBER', label: 'Member' },
                { value: 'VIEWER', label: 'Viewer' },
              ]}
            />
          </div>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Inviting...' : 'Invite'}
          </Button>
        </form>

        <div className="border-t pt-4">
          <h3 className="font-semibold mb-3 text-sm text-gray-700">Current Members</h3>
          
          {isLoadingMembers ? (
            <FormLoader />
          ) : (
            <div className="space-y-2 max-h-60 overflow-y-auto">
              {members.length === 0 ? (
                <p className="text-sm text-gray-500 italic">No other members yet.</p>
              ) : (
                members.map(member => (
                  <div key={member._id} className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
                    <div className="flex flex-col">
                      <span className="text-sm font-medium">
                        {typeof member.userId === 'object' ? member.userId.name : 'Unknown User'}
                      </span>
                      <span className="text-xs text-gray-500">
                        {typeof member.userId === 'object' ? member.userId.email : ''}
                      </span>
                      <span className="text-xs text-gray-500 uppercase">{member.role}</span>
                    </div>
                    {member.role !== 'OWNER' && (
                       <button
                        onClick={() => onRemoveMember(member._id)}
                        className="text-red-500 hover:text-red-700 text-xs font-medium"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
};
