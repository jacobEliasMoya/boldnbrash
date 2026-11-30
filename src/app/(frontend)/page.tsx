import { SceneSequence } from '@/components/organisms/SceneSequence'
import { PortfolioHero } from '@/components/organisms/PortfolioHero'
import { SkillsScene } from '@/components/organisms/SkillsScene'
import { ProfileSections } from '@/components/organisms/ProfileSections'
import { Correspondence } from '@/components/organisms/Correspondence'
import { PortfolioLoader } from '@/components/organisms/PortfolioLoader'
import { animationsEnabled } from '@/utilities/animationsEnabled'

export default function HomePage() {
  const playLoaderOnce = process.env.PORTFOLIO_LOADER_PLAY_ONCE === 'true'

  return (
    <>
      {animationsEnabled && <PortfolioLoader playOnce={playLoaderOnce} />}
      <SceneSequence>
        <PortfolioHero />
        <SkillsScene />
        <ProfileSections />
        <Correspondence />
      </SceneSequence>
    </>
  )
}
