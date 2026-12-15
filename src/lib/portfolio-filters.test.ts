import { describe, expect, it } from 'vitest';

import type { PortfolioCard } from '@/lib/cms/mappers/portfolio-items';
import { filterProjects, getProjectsFilters } from './portfolio-filters';

const makeCard = (
	slug: string,
	portfolioFilter: PortfolioCard['portfolioFilter'],
	featured = false
): PortfolioCard => ({
	title: slug,
	slug,
	portfolioType: 'empresa',
	portfolioFilter,
	discipline: 'both',
	year: 2025,
	roleAndScope: '',
	featured,
	contextSummary: null,
	coverImage: { url: 'https://cdn.example.com/cover.webp' },
	liveUrl: null,
});

const slugs = (items: PortfolioCard[]) => items.map((item) => item.slug);

describe('getProjectsFilters', () => {
	it('returns no filters when every project has the same one', () => {
		expect(getProjectsFilters([])).toEqual([]);
		expect(
			getProjectsFilters([makeCard('a', 'uxui'), makeCard('b', 'uxui')])
		).toEqual([]);
	});

	it('returns only the filters in use, in a fixed order', () => {
		expect(
			getProjectsFilters([makeCard('a', 'tools'), makeCard('b', 'uxui')])
		).toEqual(['all', 'uxui', 'tools']);
	});
});

describe('filterProjects', () => {
	const items = [
		makeCard('tool', 'tools'),
		makeCard('web', 'uxui'),
		makeCard('app', 'uxui', true),
		makeCard('system', 'designSystem', true),
	];

	it('moves the first featured project to the top', () => {
		expect(slugs(filterProjects(items, 'all'))).toEqual([
			'app',
			'tool',
			'web',
			'system',
		]);
		expect(slugs(filterProjects(items, 'uxui'))).toEqual(['app', 'web']);
	});

	it('keeps the order when no project is featured', () => {
		expect(slugs(filterProjects(items, 'tools'))).toEqual(['tool']);
	});
});
