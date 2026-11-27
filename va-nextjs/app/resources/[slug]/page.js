import {articles} from '../../../lib/content';
import {notFound} from 'next/navigation';
import {Intro,CTA,Breadcrumb} from '../../components';
export function generateStaticParams(){return articles.map(a=>({slug:a[0]}))}
export async function generateMetadata({params}){const {slug}=await params;const a=articles.find(a=>a[0]===slug);return a?{title:a[1],description:a[2],alternates:{canonical:'/resources/'+slug+'/'}}:{}}
export default async function Page({params}){const {slug}=await params;const a=articles.find(a=>a[0]===slug);if(!a)notFound();return <><Breadcrumb title="Resources"/><Intro tag="BUSINESS GUIDE" title={a[1]} description={a[2]} image="learning"/><article className="wrap section narrow"><h2>Practical next steps</h2><p>{a[3]}</p><h2>Keep human accountability</h2><p>Agree on access, quality checks and escalation procedures. Review results before expanding the engagement.</p></article><CTA/></>}
