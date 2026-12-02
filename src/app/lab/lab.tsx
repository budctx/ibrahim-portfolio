'use client';
import {useState} from 'react';
import Image from 'next/image';
import {ThemeToggle} from '@/components/theme-toggle';
import styles from './lab.module.css';

type Locale='en'|'ar';
type Item={slug:string;title:string;category:string;description:string;role:string;images:{url:string;alt:string;label:string}[]};
type Collection={slug:string;title:string;images:{url:string;alt:string}[]};
const words={
 en:{work:'Work',about:'About',contact:'Contact',role:'Digital product designer',location:'Saudi Arabia',intro:'I make complex systems easier to use.',sub:'Product design, interface design and systems thinking. Explore the work, not just the screenshots.',demo:'Explore the interface',preview:'Interactive preview',study:'View case study',gallery:'Graphic design',aboutTitle:'A systems thinker who designs.',aboutBody:'I work in the Applications Department at Imam Abdulrahman bin Faisal University. My background in Management Information Systems informs how I design flows, interfaces and practical digital products.',mail:'Email me',prev:'Previous view',next:'Next view',empty:'No published projects yet.',switcher:'Switch to Arabic',workflow:'Workflow demonstration · simulated, no live data',select:'Choose a step',reset:'Reset demo',steps:['Understand','Design','Review','Deliver'],footer:'Built around real work.'},
 ar:{work:'الأعمال',about:'عني',contact:'تواصل',role:'مصمم منتجات رقمية',location:'السعودية',intro:'أجعل الأنظمة المعقدة أسهل للاستخدام.',sub:'تصميم المنتجات والواجهات والتفكير بالأنظمة. استكشف الأعمال وتفاعل مع تفاصيلها.',demo:'استكشف الواجهة',preview:'معاينة تفاعلية',study:'عرض المشروع',gallery:'التصميم الجرافيكي',aboutTitle:'أفكر بالأنظمة وأصمم التجارب.',aboutBody:'أعمل في قسم التطبيقات بجامعة الإمام عبدالرحمن بن فيصل. خلفيتي في نظم المعلومات الإدارية تساعدني على تصميم مسارات وواجهات ومنتجات رقمية عملية.',mail:'راسلني',prev:'العرض السابق',next:'العرض التالي',empty:'لا توجد مشاريع منشورة بعد.',switcher:'Switch to English',workflow:'محاكاة لسير العمل · دون بيانات حقيقية',select:'اختر خطوة',reset:'إعادة المحاكاة',steps:['الفهم','التصميم','المراجعة','التسليم'],footer:'تجربة مبنية على أعمال حقيقية.'}
};
const flows:Record<string,{en:string[];ar:string[];detailEn:string[];detailAr:string[]}>={
 'bud-discord-events':{en:['Setup','Play','Prizes','Finish'],ar:['التجهيز','اللعب','الجوائز','الختام'],detailEn:['Configure the activity before the session.','Keep the host in control of the active round.','Select the winners and organize rewards.','Close the session with a clear summary.'],detailAr:['تجهيز الفعالية قبل الجلسة.','يبقى الهوست متحكماً بالجولة.','اختيار الفائزين وتنظيم الجوائز.','ختام الجلسة بملخص واضح.']},
 'athar':{en:['Identity','Share','Connect'],ar:['الهوية','المشاركة','التواصل'],detailEn:['Bring professional information into one card.','Share the card through a link or QR.','Give recipients a direct path to contact.'],detailAr:['جمع المعلومات المهنية في بطاقة واحدة.','مشاركة البطاقة عبر الرابط أو QR.','وصول مباشر إلى وسائل التواصل.']},
 'iau-student-app':{en:['Today','Schedule','Services'],ar:['اليوم','الجدول','الخدمات'],detailEn:['Surface what needs attention today.','Find the next class in context.','Reach academic services from one place.'],detailAr:['عرض ما يحتاج انتباه الطالب اليوم.','الوصول إلى المحاضرة التالية.','الوصول للخدمات الأكاديمية من مكان واحد.']},
 'sky-marathon':{en:['Entry','Review','Save'],ar:['الإدخال','المراجعة','الحفظ'],detailEn:['Enter the event result.','Check participants and points before committing.','Confirm only after reviewing the result.'],detailAr:['إدخال نتيجة الفعالية.','مراجعة المشاركين والنقاط قبل الاعتماد.','تأكيد الحفظ بعد مراجعة النتيجة.']}
};
function Demo({item,locale}:{item:Item;locale:Locale}){
 const t=words[locale],ar=locale==='ar';
 const [slide,setSlide]=useState(0),[step,setStep]=useState(0);
 const flow=flows[item.slug],labels=flow?.[locale]||t.steps;
 const details=ar?flow?.detailAr:flow?.detailEn;
 const pic=item.images[slide];
 const move=(delta:number)=>setSlide(v=>(v+delta+item.images.length)%item.images.length);
 return <article className={styles.project}>
  <div className={styles.projectHeader}><div><p className={styles.meta}>{item.category}</p><h2>{item.title}</h2></div><a className={styles.caseLink} href={(ar?'/ar':'')+'/projects/'+item.slug}>{t.study}<span aria-hidden="true">{ar?'↖':'↗'}</span></a></div>
  <p className={styles.description}>{item.description}</p>
  <div className={styles.demo}>
   <div className={styles.windowBar}><span className={styles.dots} aria-hidden="true"><i/><i/><i/></span><span>{t.preview}</span><span className={styles.count}>{String(slide+1).padStart(2,'0')} / {String(item.images.length).padStart(2,'0')}</span></div>
   <div className={styles.media}>{pic&&<Image key={pic.url} src={pic.url} alt={pic.alt} fill sizes="(max-width: 760px) 95vw, 800px" className={styles.image}/>}</div>
   {item.images.length>1&&<div className={styles.imageControls}><button type="button" aria-label={t.prev} onClick={()=>move(-1)}>{ar?'→':'←'}</button><div className={styles.indicators}>{item.images.map((im,i)=><button key={im.url+i} type="button" aria-label={im.label} aria-pressed={i===slide} onClick={()=>setSlide(i)}>{String(i+1).padStart(2,'0')}</button>)}</div><button type="button" aria-label={t.next} onClick={()=>move(1)}>{ar?'←':'→'}</button></div>}
   <div className={styles.flow}><div className={styles.flowHeading}><span>{t.workflow}</span><button type="button" onClick={()=>setStep(0)}>{t.reset}</button></div><div className={styles.steps} role="group" aria-label={t.select}>{labels.map((s,i)=><button type="button" key={s} aria-pressed={step===i} onClick={()=>setStep(i)}><span>{String(i+1).padStart(2,'0')}</span>{s}</button>)}</div>{details&&<p className={styles.feedback} aria-live="polite">{details[step]}</p>}</div>
  </div>
  <p className={styles.role}>{item.role}</p>
 </article>
}
export default function Lab({locale,items,collections}:{locale:Locale;items:Item[];collections:Collection[]}){
 const ar=locale==='ar',t=words[locale]; const [active,setActive]=useState('all');
 const visible=active==='all'?items:items.filter(p=>p.slug===active);
 return <main id="main" className={styles.lab} dir={ar?'rtl':'ltr'} lang={locale}><div className={styles.shell}>
 <header className={styles.header}><a className={styles.brand} href={ar?'/lab/ar':'/lab'}><span className={styles.logo}>ia<span>.</span></span><span>{ar?'إبراهيم العجمي':'Ibrahim Al-Ajmi'}<small>{t.role}</small></span></a><div className={styles.controls}><a href={ar?'/lab':'/lab/ar'} lang={ar?'en':'ar'} aria-label={t.switcher}>{ar?'EN':'عربي'}</a><ThemeToggle locale={locale}/></div></header>
 <section className={styles.intro} aria-labelledby="lab-title"><p className={styles.location}><i/> {t.location} · {t.role}</p><h1 id="lab-title">{t.intro}</h1><p>{t.sub}</p><nav aria-label={ar?'التنقل':'Navigation'} className={styles.nav}><a href="#work">{t.work}</a><a href="#about">{t.about}</a><a href="#contact">{t.contact}</a></nav></section>
 <section id="work" className={styles.work} aria-label={t.work}><div className={styles.workHead}><h2>{t.work}<span> / {String(items.length).padStart(2,'0')}</span></h2><div className={styles.filters} role="group" aria-label={t.work}><button aria-pressed={active==='all'} onClick={()=>setActive('all')}>{ar?'الكل':'All'}</button>{items.map(p=><button key={p.slug} aria-pressed={active===p.slug} onClick={()=>setActive(p.slug)}>{p.slug==='bud-discord-events'?(ar?'بُعد':"BU’D"):p.title}</button>)}</div></div>{visible.length===0&&<p>{t.empty}</p>}{visible.map(item=><Demo key={item.slug} item={item} locale={locale}/>)}</section>
 {collections.length>0&&<section className={styles.gallery}><h2>{t.gallery}</h2><div className={styles.galleryGrid}>{collections.map(c=><a key={c.slug} href={(ar?'/ar':'')+'/work/'+c.slug}><div className={styles.galleryArt}>{c.images.map((im,i)=><div key={im.url+i}><Image src={im.url} alt={im.alt} fill sizes="(max-width: 760px) 40vw, 240px"/></div>)}</div><span>{c.title}</span></a>)}</div></section>}
 <section id="about" className={styles.about}><p className={styles.meta}>{t.about}</p><h2>{t.aboutTitle}</h2><p>{t.aboutBody}</p><div className={styles.timeline}><div><span>2019–2024</span><strong>{ar?'نظم المعلومات الإدارية':'Management Information Systems'}</strong></div><div><span>2025</span><strong>{ar?'سير العمل الصحي':'Healthcare operations'}</strong></div><div><span>{ar?'2025 — الآن':'2025 — Now'}</span><strong>{ar?'تصميم الويب · الجامعة':'Web design · IAU'}</strong></div></div></section>
 <footer id="contact" className={styles.footer}><div><strong>{t.contact}</strong><p>{t.footer}</p></div><a href="mailto:ibrahim.alajmi407@gmail.com">{t.mail}</a><a href="https://www.linkedin.com/in/ibrahim-al-ajmi-97ba02335" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a></footer>
 </div></main>
}
