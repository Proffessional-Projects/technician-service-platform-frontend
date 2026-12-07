import React from 'react';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  getTechnicianVerificationDetails,
  TableDataUserType,
} from '@/services/profile';
import { useQuery } from '@tanstack/react-query';

import {
  TechnicianVerificationContent,
  TechnicianVerificationDetails,
} from './TechnicianVerificationContent';

interface TechnicianApprovalDialogProps {
  technician: TableDataUserType | null;
  open: boolean;
  onClose: () => void;
  onApprove: () => Promise<void>;
  loading: boolean;
}

export const TechnicianApprovalDialog: React.FC<
  TechnicianApprovalDialogProps
> = ({ technician, open, onClose, onApprove, loading }) => {
  const { data: verificationDetails, isLoading: detailsLoading } =
    useQuery<TechnicianVerificationDetails | null>({
      queryKey: ['technicianVerification', technician?.id],
      queryFn: () => getTechnicianVerificationDetails(technician?.id || ''),
      enabled: Boolean(technician?.id && open),
    });

  if (!technician || !open) return null;
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className='sm:max-w-[600px]'>
        <DialogHeader>
          <DialogTitle>Approve Technician</DialogTitle>
        </DialogHeader>

        {detailsLoading ? (
          <div className='py-8 text-center'>
            Loading verification details...
          </div>
        ) : (
          <TechnicianVerificationContent
            verificationDetails={verificationDetails || null}
          />
        )}

        <DialogFooter>
          <Button variant='outline' onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={onApprove} disabled={loading || detailsLoading}>
            {loading ? 'Approving...' : 'Approve Technician'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
