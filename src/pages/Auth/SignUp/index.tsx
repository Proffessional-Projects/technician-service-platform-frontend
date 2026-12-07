import React from 'react';
import { SubmitHandler, useForm } from 'react-hook-form';
import { isValidPhoneNumber } from 'react-phone-number-input';
import { useNavigate } from 'react-router-dom';

import { ISignUpFields, ISignupRequest, ISignupResponse } from '@/@types/auth';
import Loader from '@/components/Loader';
import { Button } from '@/components/ui/button';
import { MUTATION_STATUS, USER_ROLE } from '@/constants';
import { useGenericMutation } from '@/hooks/useMutationData';
import { strings } from '@/locales';
import { PUBLIC_ROUTES } from '@/routes';
import { signup } from '@/services/auth';
import { EmailRegex, EnumToArray, validatePassword } from '@/utils/common';
import { setEmailToLS, setTechnicianSignupToLS } from '@/utils/localstorage';

import AuthHeadingsAndDesc from '../components/HeadingAndDesc';
import SignUpFormField from '../components/SignUpFormField';

export interface SignUpProps {
  onRoleChange?: (role: USER_ROLE) => void;
}

const SignUp: React.FC<SignUpProps> = ({ onRoleChange }) => {
  const staticText = strings.signUp;
  const errorMessage = strings.errors;
  const navigate = useNavigate();

  const {
    control,
    watch,
    handleSubmit,
    formState: { errors },
  } = useForm<ISignUpFields>({
    mode: 'all',
    defaultValues: {
      role: undefined,
      email: '',
      phoneNumber: '',
      password: '',
    },
  });

  const selectedRole = watch('role');

  // Watch for role changes and notify parent
  React.useEffect(() => {
    if (selectedRole && onRoleChange) {
      onRoleChange(selectedRole as USER_ROLE);
    }
  }, [selectedRole, onRoleChange]);

  const signupMutation = useGenericMutation<
    ISignupRequest,
    ISignupResponse | null
  >(signup, {
    onSuccess: (response, variable) => {
      setEmailToLS(variable.email);
      if (response) {
        if (response.role === USER_ROLE.TECHNICIAN) {
          setTechnicianSignupToLS(variable);
        }
        navigate(PUBLIC_ROUTES.VERIFY_EMAIL);
      }
    },
  });

  const handleSignUp: SubmitHandler<ISignUpFields> = (formData) => {
    signupMutation.mutate(formData);
  };

  const renderButtonContent = () => {
    if (signupMutation.status === MUTATION_STATUS.PENDING) {
      return <Loader />;
    }
    return selectedRole === USER_ROLE.TECHNICIAN
      ? staticText.continue
      : staticText.btnText;
  };

  return (
    <>
      <AuthHeadingsAndDesc title={staticText.title} desc={staticText.desc} />
      <div className='space-y-2'>
        <SignUpFormField
          name='role'
          control={control}
          errors={errors}
          rules={{
            required: errorMessage.role.required,
          }}
          options={EnumToArray(USER_ROLE) as USER_ROLE[]}
          placeholder={staticText.select}
        />
        <SignUpFormField
          name='fullName'
          control={control}
          errors={errors}
          rules={{
            required: errorMessage.name.required,
          }}
          placeholder={staticText.name}
        />
        <SignUpFormField
          name='email'
          control={control}
          errors={errors}
          rules={{
            required: errorMessage.email.required,
            pattern: {
              value: EmailRegex,
              message: errorMessage.email.pattern,
            },
          }}
          placeholder={staticText.email}
        />
        <SignUpFormField
          name='phoneNumber'
          control={control}
          errors={errors}
          rules={{
            required: strings.errors.phoneNumber.required,
            validate: (value: string) =>
              isValidPhoneNumber(value) || strings.errors.phoneNumber.invalid,
          }}
          placeholder={staticText.phone}
        />
        <SignUpFormField
          name='password'
          control={control}
          errors={errors}
          rules={{
            required: strings.errors.password.required,
            validate: validatePassword,
          }}
          type='password'
          placeholder={staticText.password}
        />
        <div>
          <Button
            className='!mt-1 text-base font-semibold w-full h-10'
            onClick={handleSubmit(handleSignUp)}
            disabled={signupMutation.status === MUTATION_STATUS.PENDING}
          >
            {renderButtonContent()}
          </Button>
        </div>
      </div>
    </>
  );
};

export default SignUp;
