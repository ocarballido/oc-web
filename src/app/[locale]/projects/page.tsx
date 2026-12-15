import { hasLocale } from 'next-intl';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';

import type {
	GetPortfolioItemsResponse,
	GetPortfolioItemsVariables,
} from '@/lib/cms/types';
import { GET_PORTFOLIO_ITEMS } from '@/lib/cms/queries';
import hygraph from '@/lib/cms/client';
import { mapPortfolioCard } from '@/lib/cms/mappers/portfolio-items';
import { DEFAULT_LOCALE } from '@/config/config-constants';

import OcProjects from '@/components/organisms/projects';

export const revalidate = 300;

type Locale = 'es' | 'en';
type PageProps = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: PageProps) {
	const { locale } = await params;
	return {
		title: locale === 'en' ? 'Projects' : 'Proyectos',
	};
}

export default async function ProjectsPage({ params }: PageProps) {
	const { locale } = await params;

	if (!hasLocale(routing.locales, locale)) notFound();

	const data = await hygraph.request<
		GetPortfolioItemsResponse,
		GetPortfolioItemsVariables
	>(GET_PORTFOLIO_ITEMS, {
		locales: [locale, DEFAULT_LOCALE],
	});

	const projects = (data.portfolioItems ?? []).map(mapPortfolioCard);

	if (!projects.length) notFound();

	return <OcProjects projects={projects} locale={locale} />;
}
