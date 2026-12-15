'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import clsx from 'clsx';

import type { ProjectsFilter } from '@/lib/portfolio-filters';

import OcButtonTab from '../button-tab';

type ProjectsFilterProps = {
	active: ProjectsFilter;
	filters: ProjectsFilter[];
	onChange: (filter: ProjectsFilter) => void;
};

// CMS enum values, not translated on purpose
const LABELS: Record<Exclude<ProjectsFilter, 'all'>, string> = {
	uxui: 'UX/UI',
	designSystem: 'Design System',
	tools: 'Tools',
};

const OcProjectsFilter = ({
	active,
	filters,
	onChange,
}: ProjectsFilterProps) => {
	const t = useTranslations('projectFilter');
	const listRef = useRef<HTMLDivElement>(null);
	const [indicator, setIndicator] = useState<{
		left: number;
		width: number;
	} | null>(null);
	const [scrolled, setScrolled] = useState(false);

	useLayoutEffect(() => {
		const list = listRef.current;
		if (!list) return;

		const updateIndicator = () => {
			const tab = list.querySelector<HTMLElement>('[aria-pressed=true]');
			if (tab)
				setIndicator({ left: tab.offsetLeft, width: tab.offsetWidth });
		};

		updateIndicator();

		// Tab sizes change with the viewport and when the font loads
		const observer = new ResizeObserver(updateIndicator);
		observer.observe(list);
		return () => observer.disconnect();
	}, [active]);

	useEffect(() => {
		const handleScroll = () => setScrolled(window.scrollY > 16);

		handleScroll();
		window.addEventListener('scroll', handleScroll, { passive: true });
		return () => window.removeEventListener('scroll', handleScroll);
	}, []);

	return (
		<div className="flex items-center justify-center sticky top-29.5 z-5 pointer-events-none">
			<div
				ref={listRef}
				role="group"
				aria-label={t('label')}
				className={clsx(
					'relative flex gap-1 p-1 bg-white dark:bg-(--background-light) rounded-4xl items-center justify-center w-full sm:w-auto pointer-events-auto transition-shadow duration-300',
					scrolled ? 'shadow-lg/10 dark:shadow-lg/30' : 'shadow-xs'
				)}
			>
				{indicator && (
					<span
						aria-hidden
						className="absolute inset-y-1 left-0 rounded-full bg-primary-10 dark:bg-[#293B54] transition-[translate,width] duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none"
						style={{
							translate: indicator.left,
							width: indicator.width,
						}}
					/>
				)}
				{filters.map((filter) => (
					<OcButtonTab
						key={filter}
						label={filter === 'all' ? t('all') : LABELS[filter]}
						active={filter === active}
						onClick={() => onChange(filter)}
						className={clsx(
							'flex-auto',
							// Until the indicator is measured on the client
							!indicator &&
								filter === active &&
								'bg-primary-10 dark:bg-[#293B54]'
						)}
					/>
				))}
			</div>
		</div>
	);
};

export default OcProjectsFilter;
