import Image from 'next/image';
import {getProjects} from '@/lib/content';
import {getGraphicDesigns, graphicCategories} from '@/lib/graphic-gallery';
import {ThemeToggle} from '@/components/theme-toggle';
import styles from './studio.module.css';

type Locale = 'ar' | 'en';

export default async function Studio({locale}: {locale: Locale}) {
  const ar = locale === 'ar';
  const [all, designs] = await Promise.all([getProjects(), getGraphicDesigns()]);
  const projects = all.filter(p => p.classification !== 'playground');
  const gallery = designs.filter(d => !d.id.startsWith('preview-test-'));
  const t = ar ? {
    work:'الأعمال', about:'عني', contact:'تواصل', intro:'مصمم منتجات رقمية · السعودية',
    title:'أصمم تجارب', title2:'أوضح وأسهل.', lead:'أربط احتياجات المستخدم بمنطق النظام، وأحوّل سير العمل المعقد إلى منتجات رقمية قابلة للاستخدام والتنفيذ.',
    explore:'استكشف أعمالي', note:'تصميم المنتجات · تجربة المستخدم · تصميم الويب',
    workTitle:'من الفكرة إلى الواجهة', galleryTitle:'التصميم البصري', galleryIntro:'مختارات من أعمال التصميم الجرافيكي.',
    aboutTitle:'أبدأ من النظام، لا من الشاشة.', aboutCopy:'خلفيتي في نظم المعلومات والعمل على سير العمل تدفعني لفهم المشكلة أولاً. أصمم واجهات واضحة تراعي احتياجات المستخدم ومتطلبات التنفيذ.',
    method:['فهم السياق','هيكلة التجربة','تصميم الواجهة','التسليم والتطوير'],
    contactTitle:'لنعمل على شيء واضح ومفيد.', contactCopy:'متاح لفرص تصميم المنتجات الرقمية وتجربة المستخدم وتصميم الويب.',
    email:'راسلني', caseStudy:'عرض المشروع', viewGallery:'عرض المعرض', nav:'التنقل الرئيسي', mark:'الهوية البصرية'
  } : {
    work:'Work', about:'About', contact:'Contact', intro:'Digital Product Designer · Saudi Arabia',
    title:'Complex systems.', title2:'Clear experiences.', lead:'I connect user needs with system logic, turning complex workflows into usable, implementation-ready digital products.',
    explore:'Explore my work', note:'Product design · UX · Web design',
    workTitle:'From problem to product', galleryTitle:'Visual design', galleryIntro:'Selected graphic design work.',
    aboutTitle:'I start with the system, not the screen.', aboutCopy:'My background in information systems and real workflows shapes how I approach design. I start with the problem, then build clear interfaces around user needs and implementation constraints.',
    method:['Understand context','Structure the experience','Design the interface','Prepare for delivery'],
    contactTitle:'Let’s make something clear and useful.', contactCopy:'Open to digital product design, UX and web design opportunities.',
    email:'Email me', caseStudy:'View project', viewGallery:'View gallery', nav:'Primary navigation', mark:'Visual identity'
  };
  const prefix = ar ? '/ar' : '';
  return (
    <main id="main" lang={locale} dir={ar ? 'rtl' : 'ltr'} className={styles.studio}>
      <div className={styles.shell}>
        <header className={styles.header}>
          <a className={styles.brand} href={ar ? '/studio/ar' : '/studio'}><span className={styles.monogram} aria-hidden="true">I<span>/</span>A</span><span>{ar ? 'إبراهيم العجمي' : 'Ibrahim Al-Ajmi'}</span></a>
          <nav aria-label={t.nav} className={styles.nav}><a href="#work">{t.work}</a><a href="#about">{t.about}</a><a href="#contact">{t.contact}</a></nav>
          <div className={styles.controls}><a href={ar ? '/studio' : '/studio/ar'} lang={ar?'en':'ar'} aria-label={ar?'Switch to English':'التبديل إلى العربية'}>{ar?'EN':'عربي'}</a><ThemeToggle locale={locale}/></div>
        </header>
        <section className={styles.hero} aria-labelledby="studio-title">
          <div className={styles.heroCopy}>
            <p className={styles.kicker}>{t.intro}</p>
            <h1 id="studio-title">{t.title}<br/><span>{t.title2}</span></h1>
            <p className={styles.lead}>{t.lead}</p>
            <a className={styles.primary} href="#work">{t.explore}<span aria-hidden="true">↓</span></a>
          </div>
          <div className={styles.signature} aria-hidden="true">
            <div className={styles.signatureGrid}/>
            <div className={styles.signatureTop}><span>IA / 01</span><span>DESIGN SYSTEMS</span></div>
            <div className={styles.orbit}><div/><div/><div/><span>IA<span>.</span></span></div>
            <div className={styles.signatureBottom}><span>01 — 03</span><span>FORM / FUNCTION</span></div>
          </div>
          <div className={styles.heroFoot}><span>{t.note}</span><span>01 — {ar?'الأعمال':'SELECTED WORK'}</span></div>
        </section>
        <section id="work" className={styles.section} aria-labelledby="studio-work">
          <div className={styles.sectionHead}><div><p className={styles.kicker}>01 / {t.work}</p><h2 id="studio-work">{t.workTitle}</h2></div><span className={styles.index}>{String(projects.length).padStart(2,'0')}</span></div>
          <div className={styles.projects}>
            {projects.map((p,i)=>(
              <article key={p.projectKey} className={styles.project}>
                <a href={prefix+'/projects/'+p.slug} className={styles.projectLink}>
                  <div className={styles.projectVisual}>
                    {p.cover?.url && <Image src={p.cover.url} alt={ar?p.cover.altAr||'':p.cover.altEn||''} fill sizes="(max-width: 760px) 100vw, 60vw" className={styles.projectImage}/>}
                  </div>
                  <div className={styles.projectCopy}>
                    <span className={styles.projectNumber}>{String(i+1).padStart(2,'0')} / {p.year}</span>
                    <p className={styles.category}>{ar?p.typeAr:p.typeEn}</p>
                    <h3>{ar?p.titleAr:p.titleEn}</h3>
                    <p className={styles.description}>{ar?p.summaryAr:p.summaryEn}</p>
                    <span className={styles.projectRole}>{ar?p.roleAr:p.roleEn}</span>
                    <span className={styles.read}>{t.caseStudy}<span aria-hidden="true">{ar?'↖':'↗'}</span></span>
                  </div>
                </a>
              </article>
            ))}
          </div>
          {gallery.length>0 && <div className={styles.gallery} aria-labelledby="studio-gallery">
            <div className={styles.galleryHead}><div><h3 id="studio-gallery">{t.galleryTitle}</h3><p>{t.galleryIntro}</p></div></div>
            <div className={styles.galleryGrid}>{graphicCategories.filter(c=>gallery.some(d=>d.categorySlug===c.slug)).map(c=>{
              const works=gallery.filter(d=>d.categorySlug===c.slug);
              return <a key={c.slug} href={prefix+'/work/'+c.slug} className={styles.galleryLink}><div className={styles.galleryImages}>{works.slice(0,3).map(d=><div className={styles.galleryImage} key={d.id}><Image src={d.cover.url} alt={d.cover.alt[locale]} fill sizes="(max-width: 760px) 33vw, 25vw"/></div>)}</div><div className={styles.galleryLabel}><strong>{c.title[locale]}</strong><span>{t.viewGallery} · {works.length}</span></div></a>;
            })}</div>
          </div>}
        </section>
        <section id="about" className={styles.section+' '+styles.about} aria-labelledby="studio-about"><p className={styles.kicker}>02 / {t.about}</p><div className={styles.aboutGrid}><h2 id="studio-about">{t.aboutTitle}</h2><div><p className={styles.lead}>{t.aboutCopy}</p><ol className={styles.method}>{t.method.map((m,i)=><li key={m}><span>0{i+1}</span>{m}</li>)}</ol></div></div></section>
        <section id="contact" className={styles.section+' '+styles.contact} aria-labelledby="studio-contact"><p className={styles.kicker}>03 / {t.contact}</p><h2 id="studio-contact">{t.contactTitle}</h2><p className={styles.lead}>{t.contactCopy}</p><div className={styles.contactActions}><a className={styles.primary} href="mailto:ibrahim.alajmi407@gmail.com">{t.email}<span aria-hidden="true">{ar?'↖':'↗'}</span></a><a className={styles.secondary} href="https://www.linkedin.com/in/ibrahim-al-ajmi-97ba02335" target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">{ar?'↖':'↗'}</span></a></div></section>
        <footer className={styles.footer}><span>© Ibrahim Al-Ajmi</span><a href="#main">{ar?'العودة للأعلى':'Back to top'} ↑</a></footer>
      </div>
    </main>
  );
}
