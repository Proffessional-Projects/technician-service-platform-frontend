import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { IoLanguageSharp } from 'react-icons/io5';

import { IPreferences } from '@/@types';
import { IUser } from '@/@types/auth';
import Loader from '@/components/Loader';
import ReactDropdown from '@/components/ReactDropdown';
import { Typography } from '@/components/Typography';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { LANGUAGE_OPTIONS } from '@/constants/profile';
import { useGenericMutation } from '@/hooks/useMutationData';
import { cn } from '@/lib/utils';
import { strings } from '@/locales';
import { useAuth } from '@/provider/AuthProvider';
import { updateUserPreferences } from '@/services/profile';

const Preferences = () => {
  const { auth, setAuth } = useAuth();
  const staticText = strings.preferences;
  const {
    handleSubmit,
    formState: { isDirty },
    reset,
    setValue,
    watch,
  } = useForm<IPreferences>({
    defaultValues: {
      language: 'en',
      enableNotifications: false,
    },
    mode: 'onChange',
  });

  useEffect(() => {
    if (!auth?.user?.settings) return;
    reset({
      language: auth?.user?.settings?.language || 'en',
      enableNotifications: auth?.user?.settings?.enableNotifications || false,
    });
  }, [auth]);

  const { mutateAsync: updatePreferences, isPending: isLoading } =
    useGenericMutation(updateUserPreferences, {
      onSuccess: (data) => {
        if (data?.settings) {
          setAuth((prev) => {
            if (!prev) return null;
            const newUser: IUser = {
              ...prev.user,
              settings: data.settings,
            };
            return { ...prev, user: newUser };
          });
        }
      },
    });

  const handleCancel = () => {
    reset();
  };

  const onSubmit = (data: IPreferences) => {
    updatePreferences(data);
  };

  const handleLanguageChange = (value: string | { value: string }) => {
    const languageValue = typeof value === 'string' ? value : value.value;
    setValue('language', languageValue, { shouldDirty: true });
  };

  return (
    <div className='w-full ml-6 mt-4 max-w-sm md:max-w-xl'>
      <Typography variant='subheading'>{staticText.title}</Typography>

      <Card className='mt-4 pt-6'>
        <CardContent className='flex flex-col gap-4'>
          {/* Notification Settings */}
          <div>
            <Typography variant='md' className='font-semibold'>
              {staticText.notificationSettings}
            </Typography>
            <div className='flex items-center justify-between mt-2'>
              <Typography variant='sm'>
                {staticText.enableNotifications}
              </Typography>
              <Switch
                id='enableNotifications'
                checked={watch('enableNotifications')}
                onCheckedChange={(checked) =>
                  setValue('enableNotifications', checked, {
                    shouldDirty: true,
                  })
                }
              />
            </div>
          </div>

          {/* Language Selection with Flag Icons */}
          <div className='flex items-center justify-between'>
            <div className='flex items-center gap-2'>
              <IoLanguageSharp className='w-5 h-5' />
              <Typography variant='sm' className='font-semibold'>
                {staticText.language}
              </Typography>
            </div>
            <div className='flex items-center gap-2 mt-2'>
              <ReactDropdown
                name='language'
                // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                // // @ts-ignore
                defaultValue={LANGUAGE_OPTIONS.find(
                  (option) => option.value === watch('language'),
                )}
                options={LANGUAGE_OPTIONS}
                onChange={handleLanguageChange}
                className={cn('border-none w-auto')}
                isDirty={isDirty}
              />
            </div>
          </div>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-2 pt-2'>
            <Button
              variant='outline'
              onClick={handleCancel}
              className='text-primary'
              disabled={isLoading}
            >
              {staticText.cancel}
            </Button>
            <Button
              onClick={handleSubmit(onSubmit)}
              disabled={isLoading || !isDirty}
            >
              {isLoading ? <Loader /> : staticText.save}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Preferences;
