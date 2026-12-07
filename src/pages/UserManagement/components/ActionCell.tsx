/* eslint-disable max-lines */
/* eslint-disable no-nested-ternary */
import React, { useState } from 'react';
import { HiOutlineEye } from 'react-icons/hi2';
import { IoCheckmarkCircleOutline } from 'react-icons/io5';
import { LuLockKeyhole } from 'react-icons/lu';
import { TbSend } from 'react-icons/tb';
import { useNavigate } from 'react-router-dom';

import { AVAILABLE_JOB_MODAL } from '@/@types/availableJobs';
import StatusModal from '@/components/StatusModal';
import TooltipComponent from '@/components/Tooltip';
import {
  ADMIN_BUTTONS,
  ADMIN_PORTAL,
  BUTTON_VARIANT,
  MUTATION_STATUS,
  USER_TYPE,
} from '@/constants';
import { useResendInvoice } from '@/hooks/useResendInvoice';
import { strings } from '@/locales';
import { ButtonWithIcon } from '@/pages/AvailableJobs/components/ActionsCell';
import { ROUTES } from '@/routes';
import {
  suspendUser,
  TableDataUserType,
  unsuspendUser,
} from '@/services/profile';
import { useMutation, useQueryClient } from '@tanstack/react-query';

import UserInfo from './UserInfo';

const staticText = strings.booking;

const ActionsCell: React.FC<{
  id: string;
  userJob: ADMIN_PORTAL;
  isSuspended?: boolean;
  user?: TableDataUserType;
  url?: string;
}> = ({ id, userJob, isSuspended = false, user, url }) => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [modalType, setModalType] = useState<ADMIN_BUTTONS | null>(null);
  const [suspendReason, setSuspendReason] = useState('');
  const queryClient = useQueryClient();

  const suspendMutation = useMutation({
    mutationFn: ({ userId, reason }: { userId: string; reason: string }) =>
      suspendUser(userId, reason),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['getAllUsers'] });
      setIsOpen(false);
    },
  });

  const unsuspendMutation = useMutation({
    mutationFn: (userId: string) => unsuspendUser(userId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['getAllUsers'] });
      setIsOpen(false);
    },
  });

  const resendInvoiceMutation = useResendInvoice();

  const handleViewClick = () => {
    if (userJob === ADMIN_PORTAL.USER && user) {
      setModalType(ADMIN_BUTTONS.VIEW);
      setIsOpen(true);
    } else if (userJob === ADMIN_PORTAL.JOB) {
      navigate(ROUTES.ADMIN_TRACK_ORDER.replace(':id', id));
    } else if (userJob === ADMIN_PORTAL.INVOICE) {
      window.location.href = url || '';
    }
  };

  const handleResendClick = () => {
    setModalType(ADMIN_BUTTONS.RESEND);
    setIsOpen(true);
  };

  const handleSuspendClick = () => {
    setModalType(ADMIN_BUTTONS.SUSPEND);
    setIsOpen(true);
  };

  const handleModalAction = async () => {
    if (modalType === ADMIN_BUTTONS.SUSPEND) {
      if (isSuspended) {
        await unsuspendMutation.mutateAsync(id);
      } else {
        await suspendMutation.mutateAsync({
          userId: id,
          reason: suspendReason,
        });
      }
    } else if (modalType === ADMIN_BUTTONS.RESEND) {
      await resendInvoiceMutation.mutateAsync(id);
    }
    setIsOpen(false);
  };
  return (
    <div className='flex gap-2 justify-end'>
      <TooltipComponent
        text={staticText.view}
        trigger={
          <ButtonWithIcon
            icon={<HiOutlineEye className='!w-5 !h-5' />}
            onClick={handleViewClick}
            styleType={AVAILABLE_JOB_MODAL.OFFER}
          />
        }
      />

      {userJob !== ADMIN_PORTAL.INVOICE && (
        <TooltipComponent
          text={isSuspended ? staticText.unsuspend : staticText.suspend}
          trigger={
            <ButtonWithIcon
              icon={<LuLockKeyhole className='!w-5 !h-5' />}
              onClick={handleSuspendClick}
              styleType={
                isSuspended
                  ? AVAILABLE_JOB_MODAL.OFFER
                  : AVAILABLE_JOB_MODAL.DECLINE
              }
            />
          }
        />
      )}

      {userJob === ADMIN_PORTAL.INVOICE && (
        <TooltipComponent
          text={staticText.resend}
          trigger={
            <ButtonWithIcon
              icon={<TbSend className='!w-5 !h-5' />}
              onClick={handleResendClick}
              styleType={AVAILABLE_JOB_MODAL.OFFER}
            />
          }
        />
      )}

      {userJob !== ADMIN_PORTAL.INVOICE &&
        user?.role === USER_TYPE.TECHNICIAN &&
        !user?.status && (
          <ButtonWithIcon
            icon={<IoCheckmarkCircleOutline className='!w-5 !h-5' />}
            variant={BUTTON_VARIANT.OUTLINE}
            styleType={AVAILABLE_JOB_MODAL.OFFER}
            onClick={() =>
              window.dispatchEvent(
                new CustomEvent('APPROVE_TECHNICIAN', { detail: user }),
              )
            }
          />
        )}

      <StatusModal
        heading={
          modalType === ADMIN_BUTTONS.SUSPEND
            ? userJob === ADMIN_PORTAL.JOB
              ? staticText.suspendJob
              : isSuspended
                ? staticText.unsuspendUser
                : staticText.suspendUser
            : modalType === ADMIN_BUTTONS.VIEW
              ? 'User Information'
              : staticText.resendInvoice
        }
        description={
          modalType === ADMIN_BUTTONS.SUSPEND
            ? userJob === ADMIN_PORTAL.JOB
              ? staticText.suspendJobDesc
              : isSuspended
                ? staticText.unsuspendUserDesc
                : staticText.suspendUserDesc
            : modalType === ADMIN_BUTTONS.VIEW
              ? 'User details and account information'
              : staticText.resendDesc
        }
        primaryButtonText={staticText.cancel}
        secondaryButtonText={
          modalType === ADMIN_BUTTONS.SUSPEND
            ? isSuspended
              ? staticText.unsuspend
              : staticText.suspend
            : modalType === ADMIN_BUTTONS.VIEW
              ? 'Close'
              : staticText.resend
        }
        onPrimaryAction={() => {
          setIsOpen(false);
        }}
        onSecondaryAction={
          modalType === ADMIN_BUTTONS.VIEW
            ? () => setIsOpen(false)
            : handleModalAction
        }
        isOpen={isOpen}
        status={
          modalType === ADMIN_BUTTONS.VIEW
            ? MUTATION_STATUS.SUCCESS
            : modalType === ADMIN_BUTTONS.SUSPEND
              ? MUTATION_STATUS.ERROR
              : MUTATION_STATUS.SUCCESS
        }
        loading={suspendMutation.isPending || unsuspendMutation.isPending}
        showInput={modalType === ADMIN_BUTTONS.SUSPEND && !isSuspended}
        inputLabel='Reason for suspension'
        inputValue={suspendReason}
        onInputChange={(e) => setSuspendReason(e.target.value)}
      >
        {modalType === ADMIN_BUTTONS.VIEW && user && (
          <UserInfo user={user} isSuspended={isSuspended} />
        )}
      </StatusModal>
    </div>
  );
};

export default ActionsCell;
