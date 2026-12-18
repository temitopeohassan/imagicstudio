import { WebsiteCard, WebsiteDetail } from './website';

// Registry of portfolio project types. Each project in src/data/projects.js has a
// `type` that must be a key here. A type supplies:
//   label  — the filter button text on /portfolio
//   Card   — the grid card ({ project, onOpen })
//   Detail — the pop-up content ({ project, titleId }); titleId goes on its heading
// To add a service (mobile apps, social media, …): write its Card/Detail in a new
// file in this folder and add an entry below. Filter buttons appear in this order,
// and only for types that have at least one project.
const projectTypes = {
  website: { label: 'Website Development', Card: WebsiteCard, Detail: WebsiteDetail },
};

export default projectTypes;
