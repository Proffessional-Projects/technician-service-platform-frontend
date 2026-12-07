import React, { useState } from 'react';

import DetailsCard from '@/components/DetailsCard';

import { ACCEPTED_JOB_PAGE_TYPE } from '../components/ActionsCell';

const AcceptedJobsDetails: React.FC<{ id: string }> = ({ id }) => {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <DetailsCard
      id={id || ''}
      isOpen={isOpen}
      setIsOpen={setIsOpen}
      pageType={ACCEPTED_JOB_PAGE_TYPE.VIEW_DETAILS}
    />
  );
};

export default AcceptedJobsDetails;
