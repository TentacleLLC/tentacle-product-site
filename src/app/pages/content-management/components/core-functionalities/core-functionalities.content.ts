import { IconNames } from 'src/app/constants';

export const CoreFunctionalitiesContent = {
  sectionTitle: 'Content Management Features',
  contentCards: [
    {
      title: 'Projects',
      icon: IconNames.OVERVIEW_CUBE,
      body: `A business unit, product, office, or organization – create a shareable Project for each.`,
      jumpId: 'projects'
    },
    {
      title: 'Frameworks',
      icon: IconNames.FRAMEWORK,
      body: `All question blocks are mapped to the Tentacle index of industry-accepted Security Frameworks.`,
      jumpId: 'frameworks'
    },
    {
      title: 'Question Blocks',
      icon: IconNames.QUESTION_BLOCKS,
      body: `Capture your responses, one time. Share with others. No more spreadsheets.`,
      jumpId: 'questions'
    },
    {
      title: 'Document Library',
      icon: IconNames.FILE_DRAWER,
      body: `Manage policies, procedures, plans, diagrams in one place. Link your documents directly to responses.`,
      jumpId: 'documents'
    },
    {
      title: 'Collections',
      icon: IconNames.ASSESSMENT,
      body: `Hand selected questions related to specific topics. Address questions in more focused bite-sized sets.`,
      jumpId: 'collections'
    },
    {
      title: 'Connections',
      icon: IconNames.CONNECTION,
      body: `Connect with vendors and partners to proactively share your Projects.`,
      jumpId: 'connections'
    },
  ]
};
