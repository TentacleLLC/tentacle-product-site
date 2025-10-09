import { IconNames } from '../../../../constants';

export const FindSolutionContent = {
  sectionTitle: 'Find Your Solution With Tentacle',
  callToAction: 'Watch Video Demo',
  buildProgram: 'Build Your Security Program',
  respondAssessments: 'Respond to Assessments',
  conductAssessments: 'Conduct Assessments',
  managedServices: 'Deliver Managed Services',
  useCases: [
    {
      title: 'Build Your Security Program',
      options: [
        {
          icon: IconNames.SHIELD,
          title: 'Secure Your Organization',
          body: 'Start fresh or leverage AI tools to map existing documentation to identify gaps.',
        },
        {
          icon: IconNames.FILE_TEXT,
          title: 'Manage Efficiently',
          body: 'Centralize policies, procedures, and more in one place and share direct access as needed.',
        },
        {
          icon: IconNames.REPEAT,
          title: 'Automate Next Steps',
          body: 'Receive Risk Ratings & Recommendations for continuous improvement and better InfoSec.',
        },
      ],
      actionPrompt: 'See how organizations are formalizing their security posture'
    },
    {
      title: 'Respond to Assessments',
      options: [
        {
          icon: IconNames.BRIEFCASE,
          title: 'Win Business Faster',
          body: 'Showcase a security posture as a strength and remove barriers to new partnerships.',
        },
        {
          icon: IconNames.SHIELD,
          title: 'Achieve Compliance',
          body: 'Quickly map to industry frameworks and easily communicate alignment.',
        },
        {
          icon: IconNames.REPEAT,
          title: 'Eliminate Repetition',
          body: 'Significantly reduce security questionnaires and automate response when needed.',
        },
      ],
      actionPrompt: 'See how organizations are proactively tackling assessments'
    },
    {
      title: 'Conduct Assessments',
      options: [
        {
          icon: IconNames.SHIELD,
          title: 'Assess Your Network',
          body: 'Assess your third party ecosystem and identify vulnerabilities with advanced insights.',
        },
        {
          icon: IconNames.REPEAT,
          title: 'Eliminate Manual Management',
          body: 'Manage all security assessments in one place and customize assessments as needed.',
        },
        {
          icon: IconNames.SEARCH,
          title: 'Maintain Real-Time Visibility',
          body: 'Stay connected to track and maintain real-time visibility into your third party ecosystem.',
        },
      ],
      actionPrompt: 'See how organizations gain unparalleled security visibility'
    },
    {
      title: 'Deliver Managed Services',
      options: [
        {
          icon: IconNames.SHIELD,
          title: 'Assess Clients & Prospects',
          body: 'Assess clients\' security posture, gain insights, and identify opportunities for improvement.',
        },
        {
          icon: IconNames.PAPER_PLANE,
          title: 'Deliver Targeted Services',
          body: 'Resolve any of your clients\' gaps and implement solutions through Tentacle.',
        },
        {
          icon: IconNames.REPEAT,
          title: 'Provide Ongoing Value',
          body: 'Continually enhance and expand your clients\' security program with recommended next steps.',
        },
      ],
      actionPrompt: 'See how MSPs are enhancing service delivery'
    },
  ]
};
