'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import clsx from 'clsx';

import type { PortfolioCard } from '@/lib/cms/mappers/portfolio-items';
import {
	filterProjects,
	getProjectsFilters,
	type ProjectsFilter,
} from '@/lib/portfolio-filters';

import OcProjectsFilter from '@/components/molecules/projects-filter';
import OcPortfolioCardCover from '@/components/molecules/portfolio-card-cover';
import OcPortfolioCard from '@/components/molecules/portfolio-card';
import { OcInView } from '@/components/atoms/in-view';

type ProjectsProps = {
	projects: PortfolioCard[];
	locale: string;
};

const EXIT_MS = 200;
const MOVE_ID = 'move';
const MOVE_OPTIONS: KeyframeAnimationOptions = {
	id: MOVE_ID,
	duration: 500,
	easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
};

// A project can be a cover in one filter and a card in another, so the key
// includes the variant: the swap animates as one leaving and one entering.
const getCards = (projects: PortfolioCard[], filter: ProjectsFilter) =>
	filterProjects(projects, filter).map((project, index) => {
		const isCover = index === 0 && project.featured;
		return {
			project,
			isCover,
			key: `${project.slug}-${isCover ? 'cover' : 'card'}`,
		};
	});

const OcProjects = ({ projects, locale }: ProjectsProps) => {
	// `active` moves the tab right away; `shown` follows once the cards that
	// don't belong to the new filter have faded out.
	const [active, setActive] = useState<ProjectsFilter>('all');
	const [shown, setShown] = useState<ProjectsFilter>('all');
	const gridRef = useRef<HTMLDivElement>(null);
	const previousRects = useRef<Map<string, DOMRect> | null>(null);
	const exitTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

	const filters = getProjectsFilters(projects);
	const nextKeys = new Set(getCards(projects, active).map(({ key }) => key));

	const getCardElements = () =>
		Array.from(gridRef.current?.children ?? []) as HTMLElement[];

	const handleFilter = (filter: ProjectsFilter) => {
		setActive(filter);
		clearTimeout(exitTimer.current);
		exitTimer.current = setTimeout(() => {
			previousRects.current = new Map(
				getCardElements().map((element) => [
					element.dataset.key ?? '',
					element.getBoundingClientRect(),
				])
			);
			setShown(filter);
		}, EXIT_MS);
	};

	useEffect(() => () => clearTimeout(exitTimer.current), []);

	// Cards that stay slide from their previous position to the new one.
	// New cards are revealed by OcInView, except the cover, which doesn't use it.
	useLayoutEffect(() => {
		const previous = previousRects.current;
		if (!previous) return;

		window.scrollTo({ top: 0, behavior: 'instant' });

		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches)
			return;

		getCardElements().forEach((element) => {
			element
				.getAnimations()
				.find(({ id }) => id === MOVE_ID)
				?.cancel();

			const from = previous.get(element.dataset.key ?? '');

			if (!from) {
				if (element.dataset.cover)
					element.animate(
						{ opacity: [0, 1], scale: [0.7, 1] },
						MOVE_OPTIONS
					);
				return;
			}

			const wasVisible = from.bottom > 0 && from.top < window.innerHeight;
			if (!wasVisible) return;

			const to = element.getBoundingClientRect();
			element.animate(
				{
					translate: [
						`${from.left - to.left}px ${from.top - to.top}px`,
						'0 0',
					],
				},
				MOVE_OPTIONS
			);
		});
	}, [shown]);

	return (
		<main className="px-6 flex flex-col flex-1">
			<div className="py-6 max-w-7xl w-full mx-auto flex flex-col gap-6">
				{filters.length > 0 && (
					<OcProjectsFilter
						active={active}
						filters={filters}
						onChange={handleFilter}
					/>
				)}
				<div
					ref={gridRef}
					className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 items-start"
				>
					{getCards(projects, shown).map(
						({ project, isCover, key }, index) => (
							<div
								key={key}
								data-key={key}
								data-cover={isCover || undefined}
								className={clsx(
									'transition-[opacity,scale] duration-200 ease-in motion-reduce:transition-none',
									isCover && 'md:col-span-2 h-full',
									!nextKeys.has(key) &&
										'opacity-0 scale-90 pointer-events-none'
								)}
							>
								{isCover ? (
									<OcPortfolioCardCover
										{...project}
										locale={locale}
										className="h-full"
									/>
								) : (
									<OcInView
										delay={(index % 4) * 90}
										durationMs={650}
										once={false}
									>
										<OcPortfolioCard
											{...project}
											locale={locale}
										/>
									</OcInView>
								)}
							</div>
						)
					)}
				</div>
			</div>
		</main>
	);
};

export default OcProjects;
