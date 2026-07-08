import { useEffect, useMemo, useState } from 'react'
import data from './data/titles.json'
import Hero from './components/Hero.jsx'
import ContentRow from './components/ContentRow.jsx'
import DetailModal from './components/DetailModal.jsx'
import Player from './components/Player.jsx'
import PricingTiers from './components/PricingTiers.jsx'
import FeatureSection from './components/FeatureSection.jsx'
import FAQSection from './components/FAQSection.jsx'
import CTASection from './components/CTASection.jsx'
import Reveal from './components/Reveal.jsx'

const STRINGS = {
  en: {
    home: 'Home',
    plans: 'Plans',
    play: 'Play',
    moreInfo: 'More Info',
    newBadge: 'NEW',
    series: 'Series',
    continueWatching: 'Continue Watching',
    originals: 'AWWAL Originals',
    latest: 'Latest Releases',
    trending: 'Trending Now',
    docs: 'Documentaries',
    lang: 'عربي',
    footer: 'AWWAL — Premium regional streaming. Investor prototype, all content is illustrative.',
    featuresEyebrow: 'Why AWWAL',
    featuresTitle: 'Built different, made for the region',
    features: [
      { icon: '🎬', title: '4K Ultra HD', desc: 'Every title streams in stunning clarity, wherever you are.' },
      { icon: '📥', title: 'Offline Downloads', desc: 'Take your favorites anywhere, no connection required.' },
      { icon: '🌍', title: 'Arabic-First Curation', desc: 'Original storytelling made for the region, subtitled worldwide.' },
      { icon: '📱', title: 'Watch Everywhere', desc: 'Seamless sync across mobile, web, and TV.' },
    ],
    faqEyebrow: 'Support',
    faqTitle: 'Frequently asked questions',
    faqs: [
      { q: 'Can I cancel anytime?', a: 'Yes — there are no contracts. Cancel your membership online in two clicks, anytime.' },
      { q: 'What can I watch AWWAL on?', a: 'Stream on the web, iOS, Android, and most smart TVs and streaming devices.' },
      { q: 'Is AWWAL good for kids?', a: 'Yes, the Kids experience gives parents control with PIN-protected profiles.' },
      { q: 'How many people can watch at once?', a: 'Depends on your plan — from 2 devices on Essential up to unlimited on Elite.' },
    ],
    ctaTitle: 'Ready to start watching?',
    ctaSubtitle: 'Join thousands of viewers streaming Arabic Originals today.',
    ctaButton: 'Get Started',
  },
  ar: {
    home: 'الرئيسية',
    plans: 'الاشتراكات',
    play: 'تشغيل',
    moreInfo: 'مزيد من المعلومات',
    newBadge: 'جديد',
    series: 'مسلسل',
    continueWatching: 'متابعة المشاهدة',
    originals: 'إنتاج أووال',
    latest: 'أحدث الإصدارات',
    trending: 'الأكثر رواجاً',
    docs: 'وثائقي',
    lang: 'EN',
    footer: 'أووال — منصة بث إقليمية متميزة. نموذج أولي للمستثمرين.',
    featuresEyebrow: 'لماذا أووال',
    featuresTitle: 'مصممة خصيصاً لهذه المنطقة',
    features: [
      { icon: '🎬', title: 'جودة 4K فائقة', desc: 'كل عنوان يُبث بوضوح مذهل، أينما كنت.' },
      { icon: '📥', title: 'تنزيل بدون اتصال', desc: 'خذ مفضلاتك معك في أي مكان، دون الحاجة لاتصال بالإنترنت.' },
      { icon: '🌍', title: 'محتوى عربي أولاً', desc: 'قصص أصلية مصممة للمنطقة، مترجمة للعالم.' },
      { icon: '📱', title: 'شاهد من أي مكان', desc: 'مزامنة سلسة عبر الجوال والويب والتلفاز.' },
    ],
    faqEyebrow: 'الدعم',
    faqTitle: 'الأسئلة الشائعة',
    faqs: [
      { q: 'هل يمكنني الإلغاء في أي وقت؟', a: 'نعم — لا توجد عقود. ألغِ عضويتك عبر الإنترنت بنقرتين، في أي وقت.' },
      { q: 'على ماذا يمكنني مشاهدة أووال؟', a: 'شاهد عبر الويب و iOS و Android ومعظم أجهزة التلفاز الذكية وأجهزة البث.' },
      { q: 'هل أووال مناسبة للأطفال؟', a: 'نعم، تمنح تجربة الأطفال أولياء الأمور تحكماً عبر ملفات محمية برمز سري.' },
      { q: 'كم عدد الأشخاص الذين يمكنهم المشاهدة في وقت واحد؟', a: 'يعتمد على خطتك — من جهازين في Essential إلى عدد غير محدود في Elite.' },
    ],
    ctaTitle: 'جاهز لبدء المشاهدة؟',
    ctaSubtitle: 'انضم إلى آلاف المشاهدين الذين يستمتعون بالإنتاج العربي الأصلي اليوم.',
    ctaButton: 'ابدأ الآن',
  },
}

export default function App() {
  const [page, setPage] = useState('home')
  const [lang, setLang] = useState('en')
  const [scrolled, setScrolled] = useState(false)
  const [selectedTitle, setSelectedTitle] = useState(null)
  const [playerState, setPlayerState] = useState(null)
  const [watchlist, setWatchlist] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('awwal_watchlist') || '[]')
    } catch {
      return []
    }
  })

  const strings = STRINGS[lang]

  useEffect(() => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
    document.documentElement.lang = lang
  }, [lang])

  useEffect(() => {
    localStorage.setItem('awwal_watchlist', JSON.stringify(watchlist))
  }, [watchlist])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const titleById = useMemo(
    () => Object.fromEntries(data.titles.map((t) => [t.id, t])),
    []
  )

  const byTag = (tag, badge) =>
    data.titles.filter((t) => t.tags.includes(tag)).map((t) => ({ title: t, badge }))

  const rows = useMemo(
    () => ({
      continueWatching: data.continueWatching.map((cw) => ({
        title: titleById[cw.titleId],
        progress: cw.progress,
        resumeText: cw.resumeText,
      })),
      originals: byTag('originals', 'ORIGINAL'),
      latest: byTag('latest'),
      trending: byTag('trending'),
      documentaries: byTag('documentaries'),
    }),
    [titleById]
  )

  const heroTitle = titleById[data.heroFeatured]

  const toggleWatchlist = (id) => {
    setWatchlist((list) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]))
  }

  const playTitle = (title, episode = null, season = null, epIndex = null) => {
    const isSeries = title.type === 'series'
    const firstSeason = isSeries ? title.seasons[0] : null
    setPlayerState({
      title,
      episode: episode
        ? { ...episode, epIndex }
        : isSeries
        ? { ...firstSeason.episodes[0], epIndex: 0 }
        : null,
      season: season ?? (isSeries ? firstSeason.season : null),
    })
    setSelectedTitle(null)
  }

  return (
    <div className="app">
      <nav className={`navbar ${scrolled || page === 'pricing' ? 'scrolled' : ''}`}>
        <div className="navbar-left">
          <div className="logo">
            AWWAL<span>.</span>
          </div>
          <ul className="nav-links">
            <li>
              <button className={page === 'home' ? 'active' : ''} onClick={() => setPage('home')}>
                {strings.home}
              </button>
            </li>
            <li>
              <button className={page === 'pricing' ? 'active' : ''} onClick={() => setPage('pricing')}>
                {strings.plans}
              </button>
            </li>
          </ul>
        </div>
        <div className="navbar-right">
          <button className="icon-btn" onClick={() => setLang((l) => (l === 'en' ? 'ar' : 'en'))}>
            {strings.lang}
          </button>
          <div className="avatar" />
        </div>
      </nav>

      {page === 'home' && (
        <div className="page-transition">
          <Hero title={heroTitle} onPlay={playTitle} onMoreInfo={setSelectedTitle} strings={strings} />
          <div className="rows-section">
            <div className="container" style={{ padding: 0 }}>
              <ContentRow heading={strings.continueWatching} items={rows.continueWatching} onSelect={setSelectedTitle} />
              <ContentRow heading={strings.originals} items={rows.originals} onSelect={setSelectedTitle} />
              <ContentRow heading={strings.latest} items={rows.latest} onSelect={setSelectedTitle} />
              <ContentRow heading={strings.trending} items={rows.trending} onSelect={setSelectedTitle} />
              <ContentRow heading={strings.docs} items={rows.documentaries} onSelect={setSelectedTitle} />
            </div>
          </div>
          <FeatureSection strings={strings} />
          <Reveal as="div">
            <PricingTiers compact onViewAll={() => setPage('pricing')} />
          </Reveal>
          <FAQSection strings={strings} />
          <CTASection strings={strings} onGetStarted={() => setPage('pricing')} />
          <footer className="app-footer">
            <span>{strings.footer}</span>
            <span>© 2026 AWWAL</span>
          </footer>
        </div>
      )}

      {page === 'pricing' && (
        <div className="page-transition">
          <PricingTiers />
        </div>
      )}

      <div className="credit-line">BUILT BY SAAD KHAN</div>

      {selectedTitle && (
        <DetailModal
          title={selectedTitle}
          onClose={() => setSelectedTitle(null)}
          onPlay={playTitle}
          isInWatchlist={watchlist.includes(selectedTitle.id)}
          onToggleWatchlist={toggleWatchlist}
        />
      )}

      {playerState && (
        <Player
          title={playerState.title}
          episode={playerState.episode}
          season={playerState.season}
          onBack={() => setPlayerState(null)}
        />
      )}
    </div>
  )
}
