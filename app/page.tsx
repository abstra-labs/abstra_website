import { SiteHeader } from '@/components/site-header'
import { Motion } from '@/components/motion'
import { Capabilities, Contact, Hero, Intro, Process } from '@/components/home-sections'

export default function Page() {
  return <><SiteHeader /><main><Hero /><Intro /><Capabilities /><Process /><Contact /></main><Motion /></>
}
