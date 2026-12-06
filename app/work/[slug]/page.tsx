import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { SiteHeader } from '@/components/site-header'
import { projects } from '@/lib/content'

export function generateStaticParams() { return projects.map(({ slug }) => ({ slug })) }

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = projects.find((item) => item.slug === slug)
  if (!project) notFound()
  return <><SiteHeader /><main className="case-study"><div className="case-top"><Link href="/#work"><ArrowLeft size={16} /> BACK TO EXPLORATIONS</Link><span>SELF-INITIATED CONCEPT / {project.number}</span></div><h1>{project.name}<span className="accent">.</span></h1><div className="case-image"><Image src={project.image} alt={project.alt} fill priority sizes="100vw" /></div><div className="case-details"><div><span className="tiny-label">THE IDEA</span><h2>{project.description}</h2></div><div><span className="tiny-label">DISCIPLINES</span><p>{project.disciplines}</p><a href="mailto:hello@abstra.studio?subject=Project%20enquiry" className="text-link">START A PROJECT <ArrowUpRight size={16} /></a></div></div><div className="case-footer"><Link href="/#work">← BACK TO ALL EXPLORATIONS</Link><span>ABSTRA® / CREATIVE HOUSE</span></div></main></>
}
