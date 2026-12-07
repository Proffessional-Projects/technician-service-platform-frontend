import { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { Country, State } from 'country-state-city';
import { Settings, User } from 'lucide-react';

import { IEditUser, IUser } from '@/@types/auth';
import Loader from '@/components/Loader';
import StateIndicator from '@/components/StateIndicator';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { USER_TYPE } from '@/constants';
import { useGenericMutation } from '@/hooks/useMutationData';
import { useGenericQuery } from '@/hooks/useQueryData';
import {
  ProfileSchema,
  TechnicianProfileSchema,
} from '@/pages/Auth/TechnicianDetails/components/schema';
import { useAuth } from '@/provider/AuthProvider';
import { fetchProfile, updateProfile } from '@/services/profile';
import { setUserDetailToLS } from '@/utils/localstorage';
import { zodResolver } from '@hookform/resolvers/zod';
import { useQueryClient } from '@tanstack/react-query';

import { updateFormState } from './common/utils';
import PersonalInformation from './PersonalInformation';
import TechnicianDetails from './TechnicianDetails';

const ProfileCard: React.FC = () => {
  const [currentProfile, setCurrentProfile] = useState<IUser | null>(null);
  const [activeTab, setActiveTab] = useState('personal');
  const formInitialized = useRef(false);
  const queryClient = useQueryClient();
  const { auth, setAuth } = useAuth();

  const updateUserProfile = (updatedProfile: IUser | null) => {
    setAuth((prevAuth) => {
      if (!prevAuth) return null;
      const newUser = { ...prevAuth.user, ...updatedProfile };
      setUserDetailToLS(newUser);
      return { ...prevAuth, user: newUser };
    });
  };

  const updateProfileMutation = useGenericMutation(
    (variables: { payload: IEditUser }) => updateProfile(variables),
    {
      onSuccess: (response) => {
        if (response) {
          toast.success('Profile updated successfully');
          updateFormState(response, setCurrentProfile, form.reset);
          updateUserProfile(response);
          queryClient.invalidateQueries({
            queryKey: ['userProfile', auth?.user?.id],
          });
        }
      },
    },
  );

  const onSubmit = (formData: IEditUser) => {
    if (formData.technician?.country && formData.technician?.state) {
      const country =
        Country.getCountryByCode(formData.technician.country)?.name ?? '';
      const state =
        State.getStateByCodeAndCountry(
          formData.technician?.state ?? '',
          formData.technician?.country ?? '',
        )?.name ?? '';
      formData.technician.state = state;
      formData.technician.country = country;
    }
    updateProfileMutation.mutate({ payload: formData });
  };

  const form = useForm<IEditUser>({
    mode: 'onChange',
    resolver:
      auth?.user?.role === USER_TYPE.TECHNICIAN
        ? zodResolver(TechnicianProfileSchema)
        : zodResolver(ProfileSchema),
    defaultValues: {
      fullName: '',
      phoneNumber: '',
      profileImage: '',
      technician: {
        hourlyRate: 0,
        skillSet: [],
        certificatesDocs: [{ name: '', url: '' }],
        experienceDocs: [{ name: '', url: '' }],
        country: '',
        state: '',
        city: '',
      },
    },
  });

  const handleCancel = () => form.reset();

  const isSaveDisabled =
    !form.formState.isDirty || updateProfileMutation.isPending;
  const { data, isLoading } = useGenericQuery(
    ['userProfile', auth?.user?.id],
    () => fetchProfile(auth?.user?.id || ''),
    { enabled: !!auth?.user?.id },
  );

  useEffect(() => {
    if (data && !formInitialized.current) {
      updateFormState(data, setCurrentProfile, form.reset);

      formInitialized.current = true;
    }
  }, [data, form?.reset]);

  if (isLoading) {
    return (
      <StateIndicator state='Loading' errorMessage='Loading profile data...' />
    );
  }

  return (
    <div className='w-full h-[calc(90vh-100px)] overflow-auto max-w-4xl rounded-lg border border-gray-200 bg-white p-6 shadow-md'>
      <h2 className='text-xl font-bold mb-4 text-gray-800'>Profile Settings</h2>
      <Tabs
        defaultValue='personal'
        value={activeTab}
        onValueChange={setActiveTab}
      >
        <TabsList className='grid w-full grid-cols-2 mb-6'>
          <TabsTrigger value='personal' className='flex items-center gap-2'>
            <User className='h-4 w-4' />
            <span>Personal Information</span>
          </TabsTrigger>
          {auth?.user?.role === USER_TYPE.TECHNICIAN && (
            <TabsTrigger value='technician' className='flex items-center gap-2'>
              <Settings className='h-4 w-4' />
              <span>Technician Details</span>
            </TabsTrigger>
          )}
        </TabsList>
        <TabsContent value='personal'>
          <PersonalInformation form={form} currentProfile={currentProfile} />
        </TabsContent>
        {auth?.user?.role === USER_TYPE.TECHNICIAN && (
          <TabsContent value='technician'>
            <TechnicianDetails form={form} />
          </TabsContent>
        )}
      </Tabs>
      <div className='flex flex-col md:flex-row gap-2 pt-5'>
        <Button
          variant='outline'
          className='text-gray-600 w-full md:w-1/2'
          onClick={handleCancel}
          disabled={updateProfileMutation.isPending}
        >
          Cancel
        </Button>
        <Button
          onClick={form.handleSubmit(onSubmit)}
          disabled={isSaveDisabled}
          aria-disabled={isSaveDisabled}
          className='w-full md:w-1/2'
        >
          {updateProfileMutation.isPending ? <Loader /> : 'Save Changes'}
        </Button>
      </div>
    </div>
  );
};

export default ProfileCard;
