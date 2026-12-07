import React, { useState } from 'react';
import { useParams } from 'react-router-dom';

import DetailsCard from '@/components/DetailsCard';
import { ACCEPTED_JOB_PAGE_TYPE } from '@/pages/AcceptedJobs/components/ActionsCell';

const JobDetails = () => {
  const { id } = useParams<{ id: string }>();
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
export default JobDetails;
