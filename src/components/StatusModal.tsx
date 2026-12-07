import React from 'react';
import { IoIosCheckmarkCircle } from 'react-icons/io';
import { TiDelete } from 'react-icons/ti';

import { MUTATION_STATUS } from '@/constants';
import { cn } from '@/lib/utils';

import { Button } from './ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import Loader from './Loader';

export interface StatusModalProps {
  heading: string;
  description: string;
  primaryButtonText: string;
  secondaryButtonText: string;
  onPrimaryAction: () => void;
  onSecondaryAction: () => void;
  isOpen: boolean;
  status: MUTATION_STATUS;
  showInput?: boolean;
  inputLabel?: string;
  inputValue?: string;
  onInputChange?: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => void;
  loading?: boolean;
  customClass?: string;
  children?: React.ReactNode;
  headingClassName?: string;
}

const StatusModal: React.FC<StatusModalProps> = ({
  heading,
  description,
  primaryButtonText,
  secondaryButtonText,
  onPrimaryAction,
  onSecondaryAction,
  isOpen,
  status,
  showInput = false,
  inputLabel = '',
  inputValue = '',
  onInputChange,
  loading = false,
  customClass,
  children,
  headingClassName,
}) => {
  const icon = React.useMemo(() => {
    switch (status) {
      case 'success':
        return <IoIosCheckmarkCircle className='text-primary w-12 h-12' />;
      case 'failed':
        return <TiDelete className='text-red-500 w-12 h-12' />;
      default:
        return null;
    }
  }, [status]);

  return (
    <Dialog open={isOpen} onOpenChange={() => onPrimaryAction()}>
      <DialogContent
        className={cn(
          `md:py-8 py-4 sm:w-fit w-full max-w-[90%] md:max-w-xl sm:max-w-xl max-h-[95vh] rounded-xl sm:rounded-xl ${customClass}`,
          {
            'border-tomatoRed': status === MUTATION_STATUS.ERROR,
            'border-blue': status === MUTATION_STATUS.SUCCESS,
          },
        )}
      >
        <div className='flex justify-center mb-0'>{icon}</div>

        <DialogHeader className='space-y-2'>
          <DialogTitle className={headingClassName}>{heading}</DialogTitle>
          {description ? (
            <DialogDescription>{description}</DialogDescription>
          ) : null}
        </DialogHeader>
        {showInput && (
          <div className='flex flex-col gap-4 '>
            <Label htmlFor='reason'>{inputLabel}</Label>
            <Textarea
              id='reason'
              name='reason'
              value={inputValue}
              onChange={(e) => onInputChange?.(e)}
              className='w-full m-0'
            />
          </div>
        )}
        {children}
        <DialogFooter>
          <div
            className={`w-full mt-4 flex justify-center space-x-4 ${
              secondaryButtonText ? 'space-x-4' : 'space-x-0'
            }`}
          >
            {primaryButtonText && (
              <Button
                variant='outline'
                onClick={onPrimaryAction}
                className='w-full text-primary'
                disabled={loading}
              >
                {loading ? <Loader /> : primaryButtonText}
              </Button>
            )}
            {secondaryButtonText && (
              <Button
                variant={
                  status === MUTATION_STATUS.ERROR ? 'destructive' : 'default'
                }
                onClick={onSecondaryAction}
                disabled={loading || (showInput && !inputValue.trim())}
                className='w-full'
              >
                {loading ? <Loader /> : secondaryButtonText}
              </Button>
            )}
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default StatusModal;
