import Hero from './sections/Hero'
import JoinBanner from './sections/JoinBanner'
import Collections from './sections/Collections'
import NewArrivals from './sections/NewArrivals'
import BrandIntro from './sections/BrandIntro'
import Campaign from './sections/Campaign'
import Newsletter from './sections/Newsletter'

export default function Home() {
  return (
    <>
      <Hero />
      <JoinBanner />
      <Collections />
      <NewArrivals />
      <BrandIntro />
      <Campaign />
      <Newsletter />
    </>
  )
}