/* eslint-disable max-lines */
import { strings } from '@/locales';

import { USER_TYPE } from '.';

const staticText = strings.helpCenter.faqTopics;

export enum FAQTopicIds {
  JOB_MANAGEMENT = 'job-management',
  NAVIGATION_AND_TRACKING = 'navigation-and-tracking',
  ACCOUNT_MANAGEMENT = 'account-management',
  REQUESTING_A_REPAIR_SERVICE = 'requesting-a-repair-service',
  REAL_TIME_TRACKING = 'real-time-tracking',
  NOTIFICATIONS = 'notifications',
  INVOICING_AND_PAYMENT = 'invoicing-and-payment',
  JOB_PROGGRESS_AND_STATUS_UPDATE = 'job-progress-and-status-update',
  REVIEW_AND_FEEDBACK = 'review-and-feedback',
  REVIEW_AND_RATING = 'review-and-rating',
  TECHNICAL_SUPPORT = 'technical-support',
  USER_MANAGEMENT = 'user-management',
  PAYMENT_AND_INVOICING = 'payment-and-invoicing',
  ANALYTICS_AND_REPORTING = 'analytics-and-reporting',
  SETTINGS = 'settings',
  GENERAL = 'general',
}

export const faqTopics = {
  [USER_TYPE.TECHNICIAN]: [
    {
      text: staticText.jobManagement,
      id: FAQTopicIds.JOB_MANAGEMENT,
    },
    {
      text: staticText.navigationAndTracking,
      id: FAQTopicIds.NAVIGATION_AND_TRACKING,
    },
    {
      text: staticText.accountManagement,
      id: FAQTopicIds.ACCOUNT_MANAGEMENT,
    },
    {
      text: staticText.notifications,
      id: FAQTopicIds.NOTIFICATIONS,
    },
    {
      text: staticText.invoicingAndPayment,
      id: FAQTopicIds.INVOICING_AND_PAYMENT,
    },
    {
      text: staticText.jobProgressAndStatusUpdate,
      id: FAQTopicIds.JOB_PROGGRESS_AND_STATUS_UPDATE,
    },
    {
      text: staticText.reviewAndFeedback,
      id: FAQTopicIds.REVIEW_AND_FEEDBACK,
    },
  ],
  [USER_TYPE.CUSTOMER]: [
    {
      text: staticText.accountManagement,
      id: FAQTopicIds.ACCOUNT_MANAGEMENT,
    },
    {
      text: staticText.requestingARepairService,
      id: FAQTopicIds.REQUESTING_A_REPAIR_SERVICE,
    },
    {
      text: staticText.realTimeTracking,
      id: FAQTopicIds.REAL_TIME_TRACKING,
    },
    {
      text: staticText.notifications,
      id: FAQTopicIds.NOTIFICATIONS,
    },
    {
      text: staticText.invoicingAndPayment,
      id: FAQTopicIds.INVOICING_AND_PAYMENT,
    },
    {
      text: staticText.reviewAndRating,
      id: FAQTopicIds.REVIEW_AND_RATING,
    },
    {
      text: staticText.technicalSupport,
      id: FAQTopicIds.TECHNICAL_SUPPORT,
    },
  ],
  [USER_TYPE.ADMIN]: [
    {
      text: staticText.jobManagement,
      id: FAQTopicIds.JOB_MANAGEMENT,
    },
    {
      text: staticText.userManagement,
      id: FAQTopicIds.USER_MANAGEMENT,
    },
    {
      text: staticText.paymentAndInvoicing,
      id: FAQTopicIds.PAYMENT_AND_INVOICING,
    },
    {
      text: staticText.notifications,
      id: FAQTopicIds.NOTIFICATIONS,
    },
    {
      text: staticText.analyticsAndReporting,
      id: FAQTopicIds.ANALYTICS_AND_REPORTING,
    },
    {
      text: staticText.settings,
      id: FAQTopicIds.SETTINGS,
    },
    { text: staticText.general, id: FAQTopicIds.GENERAL },
  ],
};

export const faqData = [
  {
    id: FAQTopicIds.JOB_MANAGEMENT,
    title: staticText.jobManagement,
    questions: [
      {
        question: 'How can I change my profile?',
        answer:
          'Job requests are listed on your "Job Dashboard." They are sorted by proximity and urgency. Click on any job to view details like the customer’s location, equipment type, and service category.',
      },
      {
        question: 'How do I accept or decline job requests?',
        answer:
          'UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.',
      },
      {
        question: 'How do I view detailed information for a job?',
        answer:
          'UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.',
      },
      {
        question: 'How can I communicate with the customer?',
        answer:
          'UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.',
      },
      {
        question: 'How do I update my email address?',
        answer:
          'UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.',
      },
    ],
  },
  {
    id: FAQTopicIds.NAVIGATION_AND_TRACKING,
    title: staticText.navigationAndTracking,
    questions: [
      {
        question: 'How can I change my profile?',
        answer:
          'Job requests are listed on your "Job Dashboard." They are sorted by proximity and urgency. Click on any job to view details like the customer’s location, equipment type, and service category.',
      },
      {
        question: 'How do I accept or decline job requests?',
        answer:
          'UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.',
      },
      {
        question: 'How do I view detailed information for a job?',
        answer:
          'UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.',
      },
      {
        question: 'How can I communicate with the customer?',
        answer:
          'UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.',
      },
      {
        question: 'How do I update my email address?',
        answer:
          'UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.',
      },
    ],
  },
  {
    id: FAQTopicIds.ACCOUNT_MANAGEMENT,
    title: staticText.accountManagement,
    questions: [
      {
        question: 'How do I sign up?',
        answer:
          'UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.',
      },
      {
        question: 'How can I change my profile?',
        answer:
          'UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.',
      },
      {
        question: 'How do I delete my account?',
        answer:
          'UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.',
      },
      {
        question: 'How do I log out?',
        answer:
          'UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.',
      },
      {
        question: 'How do I update my email address?',
        answer:
          'UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.',
      },
    ],
  },
  {
    id: FAQTopicIds.REQUESTING_A_REPAIR_SERVICE,
    title: staticText.requestingARepairService,
    questions: [
      {
        question: 'How do I sign up?',
        answer:
          'UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.',
      },
      {
        question: 'How can I change my profile?',
        answer:
          'UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.',
      },
      {
        question: 'How do I delete my account?',
        answer:
          'UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.',
      },
      {
        question: 'How do I log out?',
        answer:
          'UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.',
      },
      {
        question: 'How do I update my email address?',
        answer:
          'UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.',
      },
    ],
  },
  {
    id: FAQTopicIds.REAL_TIME_TRACKING,
    title: staticText.realTimeTracking,
    questions: [
      {
        question: 'How do I sign up?',
        answer:
          'UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.',
      },
      {
        question: 'How can I change my profile?',
        answer:
          'UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.',
      },
      {
        question: 'How do I delete my account?',
        answer:
          'UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.',
      },
      {
        question: 'How do I log out?',
        answer:
          'UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.',
      },
      {
        question: 'How do I update my email address?',
        answer:
          'UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.',
      },
    ],
  },
  {
    id: FAQTopicIds.NOTIFICATIONS,
    title: staticText.notifications,
    questions: [
      {
        question: 'How do I sign up?',
        answer:
          'UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.',
      },
      {
        question: 'How can I change my profile?',
        answer:
          'UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.',
      },
      {
        question: 'How do I delete my account?',
        answer:
          'UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.',
      },
      {
        question: 'How do I log out?',
        answer:
          'UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.',
      },
      {
        question: 'How do I update my email address?',
        answer:
          'UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.',
      },
    ],
  },
  {
    id: FAQTopicIds.INVOICING_AND_PAYMENT,
    title: staticText.invoicingAndPayment,
    questions: [
      {
        question: 'How do I sign up?',
        answer:
          'UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.',
      },
      {
        question: 'How can I change my profile?',
        answer:
          'UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.',
      },
      {
        question: 'How do I delete my account?',
        answer:
          'UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.',
      },
      {
        question: 'How do I log out?',
        answer:
          'UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.',
      },
      {
        question: 'How do I update my email address?',
        answer:
          'UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.',
      },
    ],
  },
  {
    id: FAQTopicIds.JOB_PROGGRESS_AND_STATUS_UPDATE,
    title: staticText.jobProgressAndStatusUpdate,
    questions: [
      {
        question: 'How can I change my profile?',
        answer:
          'Job requests are listed on your "Job Dashboard." They are sorted by proximity and urgency. Click on any job to view details like the customer’s location, equipment type, and service category.',
      },
      {
        question: 'How do I accept or decline job requests?',
        answer:
          'UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.',
      },
      {
        question: 'How do I view detailed information for a job?',
        answer:
          'UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.',
      },
      {
        question: 'How can I communicate with the customer?',
        answer:
          'UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.',
      },
      {
        question: 'How do I update my email address?',
        answer:
          'UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.',
      },
    ],
  },
  {
    id: FAQTopicIds.JOB_PROGGRESS_AND_STATUS_UPDATE,
    title: staticText.reviewAndFeedback,
    questions: [
      {
        question: 'How can I change my profile?',
        answer:
          'Job requests are listed on your "Job Dashboard." They are sorted by proximity and urgency. Click on any job to view details like the customer’s location, equipment type, and service category.',
      },
      {
        question: 'How do I accept or decline job requests?',
        answer:
          'UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.',
      },
      {
        question: 'How do I view detailed information for a job?',
        answer:
          'UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.',
      },
      {
        question: 'How can I communicate with the customer?',
        answer:
          'UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.',
      },
      {
        question: 'How do I update my email address?',
        answer:
          'UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.',
      },
    ],
  },
  {
    id: FAQTopicIds.REVIEW_AND_FEEDBACK,
    title: staticText.reviewAndRating,
    questions: [
      {
        question: 'How do I sign up?',
        answer:
          'UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.',
      },
      {
        question: 'How can I change my profile?',
        answer:
          'UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.',
      },
      {
        question: 'How do I delete my account?',
        answer:
          'UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.',
      },
      {
        question: 'How do I log out?',
        answer:
          'UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.',
      },
      {
        question: 'How do I update my email address?',
        answer:
          'UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.',
      },
    ],
  },
  {
    id: FAQTopicIds.TECHNICAL_SUPPORT,
    title: staticText.technicalSupport,
    questions: [
      {
        question: 'How do I sign up?',
        answer:
          'UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.',
      },
      {
        question: 'How can I change my profile?',
        answer:
          'UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.',
      },
      {
        question: 'How do I delete my account?',
        answer:
          'UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.',
      },
      {
        question: 'How do I log out?',
        answer:
          'UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.',
      },
      {
        question: 'How do I update my email address?',
        answer:
          'UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.',
      },
    ],
  },
  {
    id: FAQTopicIds.USER_MANAGEMENT,
    title: staticText.userManagement,
    questions: [
      {
        question: 'How do I sign up?',
        answer:
          'UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.',
      },
      {
        question: 'How can I change my profile?',
        answer:
          'UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.',
      },
      {
        question: 'How do I delete my account?',
        answer:
          'UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.',
      },
      {
        question: 'How do I log out?',
        answer:
          'UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.',
      },
      {
        question: 'How do I update my email address?',
        answer:
          'UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.',
      },
    ],
  },
  {
    id: FAQTopicIds.PAYMENT_AND_INVOICING,
    title: staticText.paymentAndInvoicing,
    questions: [
      {
        question: 'How do I sign up?',
        answer:
          'UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.',
      },
      {
        question: 'How can I change my profile?',
        answer:
          'UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.',
      },
      {
        question: 'How do I delete my account?',
        answer:
          'UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.',
      },
      {
        question: 'How do I log out?',
        answer:
          'UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.',
      },
      {
        question: 'How do I update my email address?',
        answer:
          'UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.',
      },
    ],
  },
  {
    id: FAQTopicIds.ANALYTICS_AND_REPORTING,
    title: staticText.analyticsAndReporting,
    questions: [
      {
        question: 'How do I sign up?',
        answer:
          'UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.',
      },
      {
        question: 'How can I change my profile?',
        answer:
          'UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.',
      },
      {
        question: 'How do I delete my account?',
        answer:
          'UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.',
      },
      {
        question: 'How do I log out?',
        answer:
          'UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.',
      },
      {
        question: 'How do I update my email address?',
        answer:
          'UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.',
      },
    ],
  },
  {
    id: FAQTopicIds.SETTINGS,
    title: staticText.settings,
    questions: [
      {
        question: 'How do I sign up?',
        answer:
          'UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.',
      },
      {
        question: 'How can I change my profile?',
        answer:
          'UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.',
      },
      {
        question: 'How do I delete my account?',
        answer:
          'UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.',
      },
      {
        question: 'How do I log out?',
        answer:
          'UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.',
      },
      {
        question: 'How do I update my email address?',
        answer:
          'UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.',
      },
    ],
  },
  {
    id: FAQTopicIds.GENERAL,
    title: staticText.general,
    questions: [
      {
        question: 'How do I sign up?',
        answer:
          'UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.',
      },
      {
        question: 'How can I change my profile?',
        answer:
          'UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.',
      },
      {
        question: 'How do I delete my account?',
        answer:
          'UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.',
      },
      {
        question: 'How do I log out?',
        answer:
          'UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.',
      },
      {
        question: 'How do I update my email address?',
        answer:
          'UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.',
      },
    ],
  },
];
