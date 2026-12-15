export const GET_TRAJECTORIES = `
	query GetTrajectories($locales: [Locale!]!) {
		trajectories(locales: $locales) {
            begin
            company
            end
            id
            location
            responsabilities
            role
            tools {
            ... on Badge {
                id
                badgeTitle
            }
            }
        }
	}
`;

export const GET_WELCOME = `
	query GetWelcome($locales: [Locale!]!) {
		welcomes(locales: $locales) {
			id
			thinkCard {
				... on ThinkCard {
				id
				type
				tools {
					... on Badge {
					id
					badgeTitle
					}
				}
				title
				link
				description
				}
			}
			title
			subtitle
			content
		}
	}
`;

export const GET_SKILLS = `
	query GetSkills($locales: [Locale!]!) {
		skills(locales: $locales) {
			skill {
				type
				categories {
					... on SkillCategoryList {
						id
						list
						title
					}
				}
			}
		}
	}
`;

// ─── PORTFOLIO ITEM ───────────────────────────────────────────────────────────
// Añadir al final de /src/lib/cms/queries.ts

export const GET_PORTFOLIO_ITEMS = `
	query GetPortfolioItems($locales: [Locale!]!) {
		portfolioItems(locales: $locales, orderBy: year_DESC, first: 100) {
			title
			slug
			portfolioType
			portfolioFilter
			discipline
			year
			roleAndScope
			featured
			contextSummary
			liveUrl
			coverImage {
				url
			}
		}
	}
`;

export const GET_PORTFOLIO_ITEM = `
	query GetPortfolioItem($slug: String!, $locales: [Locale!]!) {
		portfolioItem(where: { slug: $slug }, locales: $locales) {
			title
			slug
			portfolioType
			discipline
			year
			roleAndScope
			stackInContext
			techStack
			liveUrl
			featured
			coverImage {
				url
			}

			contextSummary
			contextBody { raw }
			contextTags
			measurableGoal

			processSummary
			processTags
			realUser { raw }
			criticalFlows { raw }
			explorationAndDiscarded { raw }
			informationArchitecture { raw }
			processImages {
				url
			}

			designDecisionsSummary
			designDecisionsTags
			designDecisions {
				decisionTitle
				decisionBody { raw }
				decisionImage {
					url
				}
			}
			visualSystem { raw }
			edgeCases { raw }

			codeTransitionSummary
			codeTransitionTags
			componentArchitecture { raw }
			whatChangedWhenCoding { raw }
			tokensAndNaming { raw }
			handoffAndDocs { raw }

			gallery {
				url
			}
			beforeAfterImages {
				url
			}
			videoUrl

			resultSummary
			whatChanged { raw }
			whatIdoDifferently { raw }
			metrics { raw }
			nextSteps { raw }
		}
	}
`;
