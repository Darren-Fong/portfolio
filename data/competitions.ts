import { PORTFOLIO_CONTENT } from './portfolioContent'

export const competitionsData = {
  en: PORTFOLIO_CONTENT.honourGroups.map((group) => ({
    category: group.groupLabel,
    items: group.entries.map((entry) => ({
      name: entry.title,
      year: entry.year,
      award: entry.award,
      description: entry.detail,
    })),
  })),
}
