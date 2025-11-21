export interface TourStep {
  id: string;
  selector: string;
  title: string;
  description: string;
  position?: 'top' | 'bottom' | 'left' | 'right' | 'center';
}

export const onboardingSteps: TourStep[] = [
  {
    id: 'darkmode',
    selector: '[data-tour="darkmode-toggle"]',
    title: 'Dark Mode',
    description: 'Toggle between light and dark themes to customize your viewing experience.',
    position: 'bottom',
  },
  {
    id: 'find-people',
    selector: '[data-tour="find-people"]',
    title: 'Find People',
    description: 'Search and discover people across your network with advanced filtering options.',
    position: 'bottom',
  },
  {
    id: 'new-grid',
    selector: '[data-tour="new-grid"]',
    title: 'New Grid',
    description: 'Create a new grid to organize and manage your data efficiently.',
    position: 'bottom',
  },
  {
    id: 'grid-list-toggle',
    selector: '[data-tour="grid-list-toggle"]',
    title: 'View Toggle',
    description: 'Switch between grid and list views to see your data in different formats.',
    position: 'bottom',
  },
  {
    id: 'tabs',
    selector: '[data-tour="tabs"]',
    title: 'Navigation Tabs',
    description: 'Switch between My Grids and Starred items to filter your content.',
    position: 'bottom',
  },
  {
    id: 'table-list',
    selector: '[data-tour="table-list"]',
    title: 'Data Table',
    description: 'View and manage all your grids in a sortable, organized table format.',
    position: 'top',
  },
  {
    id: 'pagination',
    selector: '[data-tour="pagination"]',
    title: 'Pagination',
    description: 'Navigate through multiple pages of results using the pagination controls.',
    position: 'top',
  },
  {
    id: 'search-bar',
    selector: '[data-tour="search-bar"]',
    title: 'Search Bar',
    description: 'Quickly find grids and workbooks by typing keywords in the search bar.',
    position: 'bottom',
  },
  {
    id: 'profile-menu',
    selector: '[data-tour="profile-menu"]',
    title: 'Profile Menu',
    description: 'Access your profile, settings, help, and account options from here.',
    position: 'bottom',
  },
];

