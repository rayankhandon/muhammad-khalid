import Elias, { MobileShowcaseBlock } from '@/components/ui/elias-author-hero'
import { BelowHeroPortfolio, PortfolioFooter } from '@/components/portfolio-sections'
import { HERO_DATA } from '@/lib/portfolio-data'

export default function HomePage() {
  return (
    <>
      <main>
        <Elias {...HERO_DATA} />
        <BelowHeroPortfolio />
        <MobileShowcaseBlock {...HERO_DATA} />
      </main>
      <PortfolioFooter />
    </>
  )
}
