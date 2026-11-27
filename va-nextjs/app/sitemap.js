import {site,services,articles} from '../lib/content';
export const dynamic='force-static';
export default function sitemap(){return ['', 'about-us','services','industries','how-it-works','ai-learning-development','pricing','resources','contact','privacy',...services.map(s=>'services/'+s[0]),...articles.map(a=>'resources/'+a[0])].map(p=>({url:site+(p?'/'+p+'/':'/')}))}
