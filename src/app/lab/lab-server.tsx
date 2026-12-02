import {getProjects} from '@/lib/content';
import {getGraphicDesigns,graphicCategories} from '@/lib/graphic-gallery';
import Lab from './lab';
export default async function LabServer({locale}:{locale:'en'|'ar'}){
 const ar=locale==='ar';const [projects,designs]=await Promise.all([getProjects(),getGraphicDesigns()]);
 const items=projects.filter(p=>p.classification!=='playground'&&p.cover?.url).map(p=>{
  const seen=new Set<string>();
  const images=[p.cover!,...(p.gallery||[])].filter(im=>{if(seen.has(im.url))return false;seen.add(im.url);return true;}).map((im,i)=>({url:im.url,alt:(ar?im.altAr:im.altEn)||'',label:(ar?im.captionAr:im.captionEn)||(ar?'عرض '+(i+1):'View '+(i+1))}));
  return {slug:p.slug,title:ar?p.titleAr:p.titleEn,category:(ar?p.typeAr:p.typeEn)||'',description:(ar?p.summaryAr:p.summaryEn)||'',role:(ar?p.roleAr:p.roleEn)||'',images};
 });
 const clean=designs.filter(d=>!d.id.startsWith('preview-test-'));
 const collections=graphicCategories.filter(c=>clean.some(d=>d.categorySlug===c.slug)).map(c=>({slug:c.slug,title:c.title[locale],images:clean.filter(d=>d.categorySlug===c.slug).slice(0,3).map(d=>({url:d.cover.url,alt:d.cover.alt[locale]}))}));
 return <Lab locale={locale} items={items} collections={collections}/>;
}
