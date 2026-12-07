import React from 'react';
import { useLocation, useParams } from 'react-router-dom';

import { ACCEPTED_JOB_PAGE_TYPE } from './components/ActionsCell';
import AcceptedJobsDetails from './details';
import AcceptedJobsTrackOrder from './trackOrder';

const AcceptedJobsWork = () => {
  const { id } = useParams<{ id: string }>();
  const location = useLocation();

  const searchParams = new URLSearchParams(location.search);
  const pageType = searchParams.get('pageType');

  if (pageType === ACCEPTED_JOB_PAGE_TYPE.VIEW_DETAILS) {
    return (
      <div>
        <AcceptedJobsDetails id={id as string} />
      </div>
    );
  } else if (pageType === ACCEPTED_JOB_PAGE_TYPE.TRACK_ORDER) {
    return <AcceptedJobsTrackOrder id={id as string} />;
  }

  return null;
};

export default AcceptedJobsWork;
