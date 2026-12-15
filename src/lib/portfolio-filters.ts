import type { CMSPortfolioFilter } from '@/lib/cms/types';
import type { PortfolioCard } from '@/lib/cms/mappers/portfolio-items';

export type ProjectsFilter = 'all' | CMSPortfolioFilter;

const PORTFOLIO_FILTERS: CMSPortfolioFilter[] = [
	'uxui',
	'designSystem',
	'tools',
];

// Filters with at least one project. Empty when there is nothing to choose from.
export function getProjectsFilters(items: PortfolioCard[]): ProjectsFilter[] {
	const used = PORTFOLIO_FILTERS.filter((filter) =>
		items.some((item) => item.portfolioFilter === filter)
	);

	return used.length > 1 ? ['all', ...used] : [];
}

// Projects of a filter, with the first featured one at the top (cover card)
export function filterProjects(
	items: PortfolioCard[],
	filter: ProjectsFilter
): PortfolioCard[] {
	const filtered =
		filter === 'all'
			? items
			: items.filter((item) => item.portfolioFilter === filter);
	const featured = filtered.find((item) => item.featured);

	return featured
		? [featured, ...filtered.filter((item) => item !== featured)]
		: filtered;
}
