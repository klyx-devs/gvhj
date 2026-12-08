import { useEffect, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronLeft, ChevronRight, Clock3, Gauge, Instagram, MapPin, Menu, Phone, ShieldCheck, Sparkles, X } from 'lucide-react'
import CarScene from './components/CarScene'
import { business, demoStats } from './config'

type Service = { number: string; title: string; description: string; image: string; tag: string }
const services: Service[] = [
  { number: '01', title: 'Комплексная диагностика', description: 'Полная проверка электронных систем, узлов и технического состояния автомобиля.', image: 'https://images.unsplash.com/photo-1632823471565-1ecdf5c6e4a5?auto=format&fit=crop&w=1000&q=85', tag: 'CHECK / 360°' },
  { number: '02', title: 'Техническое обслуживание', description: 'Регламентные работы, масла и расходные материалы с точностью до допуска.', image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=1000&q=85', tag: 'CARE / SERVICE' },
  { number: '03', title: 'Ремонт двигателя', description: 'Точная диагностика и восстановление силовых агрегатов любой сложности.', image: 'https://images.unsplash.com/photo-1517524206127-48bbd363f3d7?auto=format&fit=crop&w=1000&q=85', tag: 'POWER / UNIT' },
  { number: '04', title: 'Ремонт подвески', description: 'Возвращаем автомобилю точную управляемость, устойчивость и комфорт.', image: 'https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=1000&q=85', tag: 'CONTROL / DRIVE' },
  { number: '05', title: 'Детейлинг', description: 'Защита, восстановление и безупречный внешний вид каждой поверхности.', image: 'https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=1000&q=85', tag: 'DETAIL / FINISH' },
  { number: '06', title: 'Тормозная система', description: 'Проверка и обслуживание тормозных механизмов без компромиссов.', image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=1000&q=85', tag: 'SAFETY / STOP' },
]
const techPoints = [
  { id: '01', title: 'Двигатель', text: 'Диагностика силового агрегата, проверка параметров, поиск неисправностей и ремонт.', position: 'top' },
  { id: '02', title: 'Подвеска', text: 'Проверка амортизаторов, рычагов, сайлентблоков и геометрии ходовой части.', position: 'left' },
  { id: '03', title: 'Колёса', text: 'Шиномонтаж, балансировка и контроль состояния колёсных дисков и шин.', position: 'bottom' },
  { id: '04', title: 'Тормоза', text: 'Контроль колодок, дисков, суппортов и тормозной жидкости.', position: 'right' },
  { id: '05', title: 'Электроника', text: 'Компьютерная диагностика блоков управления и электронных систем.', position: 'upper' },
]
const reviews = [
  { name: 'Александр М.', car: 'Porsche 911 Carrera', date: '12.10.2026', text: 'Приехал на диагностику перед дальней поездкой. Всё объяснили по делу, показали результаты и согласовали работы до начала. Очень высокий уровень.' },
  { name: 'Дмитрий К.', car: 'BMW M5 Competition', date: '28.09.2026', text: 'Редко встречаю сервис, где настолько внимательно относятся к деталям. Чёткая коммуникация, чистая зона выдачи и никаких неожиданных пунктов в счёте.' },
  { name: 'Мария В.', car: 'Mercedes-Benz GLE', date: '04.09.2026', text: 'Записалась онлайн, приняли вовремя. Команда подробно рассказала о состоянии машины и предложила только действительно необходимые работы.' },
]
const gallery = [
  { title: 'Точная диагностика', image: 'https://images.unsplash.com/photo-1632823471565-1ecdf5c6e4a5?auto=format&fit=crop&w=1200&q=85', size: 'wide' },
  { title: 'Рабочее пространство', image: 'https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=900&q=85', size: 'tall' },
  { title: 'Детейлинг кузова', image: 'https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=900&q=85', size: '' },
  { title: 'Инженерия в деталях', image: 'https://images.unsplash.com/photo-1517524206127-48bbd363f3d7?auto=format&fit=crop&w=900&q=85', size: '' },
]

function Eyebrow({ children }: { children: ReactNode }) { return <div className="eyebrow"><span />{children}</div> }
function Header({ onBook }: { onBook: () => void }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => { const fn = () => setScrolled(window.scrollY > 40); window.addEventListener('scroll', fn); return () => window.removeEventListener('scroll', fn) }, [])
  const links = [['Главная', '#home'], ['Услуги', '#services'], ['О компании', '#about'], ['Галерея', '#gallery'], ['Контакты', '#contacts']]
  return <header className={`header ${scrolled ? 'header-scrolled' : ''}`}>
    <a className="brand" href="#home" aria-label="APEX GARAGE главная"><span className="brand-mark">A<span>.</span></span><span className="brand-name">APEX <b>GARAGE</b><small>PRECISION AUTOMOTIVE</small></span></a>
    <nav className="desktop-nav">{links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</nav>
    <div className="header-actions"><a className="header-phone" href={`tel:${business.phoneRaw}`}><Phone size={14} />{business.phone}</a><button className="button button-small" onClick={onBook}>Записаться <ArrowUpRight size={15} /></button></div>
    <button className="mobile-toggle" aria-label="Открыть меню" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    <AnimatePresence>{open && <motion.nav className="mobile-nav" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>{links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}<ArrowUpRight size={16}/></a>)}<a href={`tel:${business.phoneRaw}`}>{business.phone}</a><button className="button" onClick={() => { setOpen(false); onBook() }}>Записаться <ArrowUpRight size={16}/></button></motion.nav>}</AnimatePresence>
  </header>
}

function BookingModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')
  const [phone, setPhone] = useState('')
  const [service, setService] = useState('Комплексная диагностика')
  const [busy, setBusy] = useState(false)
  const [demoMode, setDemoMode] = useState(false)
  useEffect(() => { if (!open) { setSent(false); setError('') } }, [open])
  const formatPhone = (value: string) => {
    const digits = value.replace(/\D/g, '').replace(/^8/, '7').replace(/^7/, '') .slice(0, 10)
    const parts = [digits.slice(0, 3), digits.slice(3, 6), digits.slice(6, 8), digits.slice(8, 10)]
    return '+7' + (parts[0] ? ` (${parts[0]}` : '') + (parts[0]?.length === 3 ? ')' : '') + (parts[1] ? ` ${parts[1]}` : '') + (parts[2] ? `-${parts[2]}` : '') + (parts[3] ? `-${parts[3]}` : '')
  }
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); setError('')
    const data = new FormData(e.currentTarget)
    if (phone.replace(/\D/g, '').length < 11) { setError('Проверьте номер телефона.'); return }
    setBusy(true)
    const payload = Object.fromEntries(data.entries())
    // Demo mode: connect this request to your own backend endpoint before production.
    try {
      const endpoint = import.meta.env.VITE_BOOKING_ENDPOINT
      if (endpoint) {
        setDemoMode(false)
        const response = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
        if (!response.ok) throw new Error('Не удалось отправить заявку')
      } else {
        setDemoMode(true)
        await new Promise(resolve => setTimeout(resolve, 650))
        console.info('APEX booking demo payload:', payload)
      }
      setSent(true)
    } catch { setError('Не удалось отправить заявку. Попробуйте позвонить нам.'); }
    finally { setBusy(false) }
  }
  return <AnimatePresence>{open && <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={e => { if (e.target === e.currentTarget) onClose() }}>
    <motion.div className="booking-modal" initial={{ opacity: 0, y: 24, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 18 }}>
      <button className="modal-close" onClick={onClose} aria-label="Закрыть"><X /></button>
      {sent ? <div className="success-state"><div className="success-icon"><Check size={30}/></div><Eyebrow>REQUEST RECEIVED</Eyebrow><h2>{demoMode ? <>Демо <i>запрос.</i></> : <>Заявка <i>принята.</i></>}</h2><p>{demoMode ? 'Форма работает в демонстрационном режиме: данные не отправлены в автосервис. Подключите backend endpoint, чтобы принимать реальные заявки.' : 'Спасибо. Администратор свяжется с вами для подтверждения времени.'}</p><button className="button" onClick={onClose}>Отлично <ArrowRight size={16}/></button></div> : <>
        <Eyebrow>APEX / APPOINTMENT</Eyebrow><h2>Запись на <i>сервис.</i></h2><p className="modal-intro">Оставьте контакты. Мы уточним детали и подберём удобное время.</p>
        <form onSubmit={submit}>
          <div className="form-grid"><label>Ваше имя<input name="name" placeholder="Александр" required minLength={2}/></label><label>Телефон<input name="phone" value={phone} onChange={e => setPhone(formatPhone(e.target.value))} placeholder="+7 (___) ___-__-__" required inputMode="tel" /></label><label>Марка автомобиля<input name="brand" placeholder="Например, Porsche" required/></label><label>Модель<input name="model" placeholder="Например, 911 Carrera"/></label><label className="full-field">Услуга<select name="service" value={service} onChange={e => setService(e.target.value)}>{services.map(s => <option key={s.number}>{s.title}</option>)}</select></label><label>Желаемая дата<input name="date" type="date" min={new Date().toISOString().slice(0, 10)}/></label><label>Комментарий<input name="comment" placeholder="Опишите задачу (необязательно)"/></label></div>
          {error && <div className="form-error">{error}</div>}<button className="button form-submit" type="submit" disabled={busy}>{busy ? 'ОТПРАВЛЯЕМ…' : 'ОТПРАВИТЬ ЗАЯВКУ'} <ArrowUpRight size={17}/></button><p className="form-note">Нажимая кнопку, вы соглашаетесь на обработку персональных данных.</p>
        </form>
      </>}
    </motion.div>
  </motion.div>}</AnimatePresence>
}

function App() {
  const [booking, setBooking] = useState(false)
  const [activePoint, setActivePoint] = useState(techPoints[0])
  const [review, setReview] = useState(0)
  const [activeService, setActiveService] = useState<number | null>(null)
  const openBooking = () => setBooking(true)
  return <>
    <Header onBook={openBooking}/>
    <main>
      <section className="hero" id="home">
        <div className="hero-grid"/><div className="hero-glow"/>
        <div className="hero-copy"><Eyebrow>PREMIUM AUTOMOTIVE STUDIO · MOSCOW</Eyebrow><h1>СОВЕРШЕНСТВО<br/>В КАЖДОЙ <em>ДЕТАЛИ.</em></h1><p>Профессиональный уход, диагностика и обслуживание автомобилей нового уровня.</p><div className="hero-buttons"><button className="button" onClick={openBooking}>Записаться на обслуживание <ArrowUpRight size={17}/></button><a className="text-link" href="#services">Наши услуги <ArrowRight size={16}/></a></div><div className="hero-signature">PRECISION. PERFORMANCE. PERFECTION.</div></div>
        <CarScene />
        <div className="hero-car-label"><span>01 / 05</span><i/> ENGINEERED TO PERFORM</div>
        <a className="scroll-cue" href="#services"><span>SCROLL TO EXPLORE</span><ArrowDown size={16}/></a>
        <div className="hero-index">AG — 001 / 2026</div>
      </section>

      <section className="services-section section-pad" id="services">
        <div className="section-top"><div><Eyebrow>WHAT WE DO / 01</Eyebrow><h2>Сервис без<br/><i>компромиссов.</i></h2></div><p className="section-aside">Технологии, опыт и внимание к деталям. Всё, что нужно вашему автомобилю, в одном пространстве.</p></div>
        <div className="services-grid">{services.map((s, i) => <motion.article className={`service-card ${activeService === i ? 'service-active' : ''}`} key={s.number} onMouseEnter={() => setActiveService(i)} onMouseLeave={() => setActiveService(null)} initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: .55, delay: (i % 3) * .08 }}>
          <div className="service-image" style={{ backgroundImage: `linear-gradient(180deg,rgba(8,9,11,.05),rgba(8,9,11,.8)),url(${s.image})` }}><span>{s.tag}</span><b>{s.number}</b></div><div className="service-info"><h3>{s.title}</h3><p>{s.description}</p><button aria-label={`Записаться: ${s.title}`} onClick={() => { setBooking(true) }}>Подробнее <ArrowUpRight size={16}/></button></div>
        </motion.article>)}</div>
      </section>

      <section className="about-section section-pad" id="about"><div className="about-visual"><div className="about-image"/><div className="about-stamp"><span>APEX</span><b>EST.<br/>2014</b></div><div className="about-image-caption">FIG. 01 — BUILT AROUND PRECISION</div></div><div className="about-copy"><Eyebrow>THE APEX STANDARD / 02</Eyebrow><h2>Точность —<br/>это <i>привычка.</i></h2><p>Мы создали пространство, в котором инженерный подход встречается с безупречным сервисом. Каждая рекомендация обоснована, каждый этап прозрачен, каждый автомобиль получает внимание, которого заслуживает.</p><div className="about-values"><div><ShieldCheck/><span><b>Прозрачность</b><small>Согласуем работы до начала</small></span></div><div><Gauge/><span><b>Точность</b><small>Проверенные технологии и регламенты</small></span></div><div><Sparkles/><span><b>Забота</b><small>Внимание к каждой детали</small></span></div></div><a className="text-link" href="#contacts">Познакомиться с нами <ArrowUpRight size={16}/></a></div></section>

      <section className="stats-section"><div className="stats-heading"><Eyebrow>TRUST IS EARNED / 03</Eyebrow><p>Результат, который<br/><i>говорит за нас.</i></p></div><div className="stats-grid">{demoStats.map((s, i) => <div className="stat" key={s.label}><span>0{i + 1}</span><strong>{s.value}</strong><small>{s.label}</small></div>)}</div><div className="stats-disclaimer">* Демонстрационные показатели. Замените на подтверждённые данные компании.</div></section>

      <section className="tech-section section-pad"><div className="section-top"><div><Eyebrow>ENGINEERED CARE / 04</Eyebrow><h2>Знаем ваш автомобиль<br/><i>изнутри.</i></h2></div><p className="section-aside">Выберите узел автомобиля, чтобы узнать, как мы поддерживаем его в идеальном состоянии.</p></div><div className="tech-layout"><div className="tech-car"><div className="tech-car-glow"/><img src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1500&q=90" alt="Спортивный автомобиль в профиль"/><div className="tech-image-tag">APEX / VEHICLE SYSTEMS</div>{techPoints.map((p, i) => <button key={p.id} className={`tech-hotspot hotspot-${p.position} ${activePoint.id === p.id ? 'hotspot-active' : ''}`} onClick={() => setActivePoint(p)} aria-label={p.title}><span>{p.id}</span><i/></button>)}</div><div className="tech-info"><span className="tech-number">{activePoint.id} / 05</span><div className="tech-line"/><Eyebrow>SELECTED SYSTEM</Eyebrow><h3>{activePoint.title}</h3><p>{activePoint.text}</p><button className="text-link" onClick={openBooking}>Записаться на диагностику <ArrowUpRight size={16}/></button><div className="tech-selector">{techPoints.map(p => <button key={p.id} onClick={() => setActivePoint(p)} className={activePoint.id === p.id ? 'selected' : ''}><span>{p.id}</span>{p.title}<ArrowUpRight size={14}/></button>)}</div></div></div></section>

      <section className="gallery-section section-pad" id="gallery"><div className="section-top"><div><Eyebrow>INSIDE APEX / 05</Eyebrow><h2>Пространство<br/><i>совершенства.</i></h2></div><p className="section-aside">Рабочая среда, созданная для точности. Профессиональное оборудование и чистота на каждом этапе.</p></div><div className="gallery-grid">{gallery.map((g, i) => <motion.div key={g.title} className={`gallery-item ${g.size}`} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .08 }}><img src={g.image} alt={g.title} loading="lazy"/><div><span>0{i + 1} / APEX SPACE</span><b>{g.title}</b><ArrowUpRight size={18}/></div></motion.div>)}</div></section>

      <section className="reviews-section section-pad"><div className="reviews-head"><div><Eyebrow>CLIENT STORIES / 06</Eyebrow><h2>Доверие —<br/><i>лучшая оценка.</i></h2></div><div className="review-controls"><button onClick={() => setReview((review + reviews.length - 1) % reviews.length)} aria-label="Предыдущий отзыв"><ChevronLeft/></button><button onClick={() => setReview((review + 1) % reviews.length)} aria-label="Следующий отзыв"><ChevronRight/></button></div></div><div className="review-card"><div className="review-mark">“</div><div className="review-content"><div className="stars">★★★★★ <span>5.0 / 5.0</span></div><AnimatePresence mode="wait"><motion.div key={review} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: .25 }}><blockquote>{reviews[review].text}</blockquote><div className="review-author"><div><b>{reviews[review].name}</b><span>{reviews[review].car}</span></div><time>{reviews[review].date}</time></div></motion.div></AnimatePresence></div><div className="review-count">0{review + 1}<span> / 0{reviews.length}</span></div></div><p className="demo-note">Демонстрационные отзывы. Замените на реальные отзывы клиентов с их согласия.</p></section>

      <section className="cta-section"><div className="cta-bg"/><div className="cta-content"><Eyebrow>YOUR CAR. OUR CRAFT.</Eyebrow><h2>Ваш автомобиль<br/>заслуживает <i>большего.</i></h2><p>Запишитесь на обслуживание и почувствуйте разницу APEX.</p><button className="button" onClick={openBooking}>Записаться на сервис <ArrowUpRight size={17}/></button></div><div className="cta-side">APEX GARAGE <span>PRECISION AUTOMOTIVE STUDIO</span></div></section>

      <section className="contacts-section section-pad" id="contacts"><div className="contacts-main"><Eyebrow>FIND YOUR WAY / 07</Eyebrow><h2>До встречи<br/><i>в APEX.</i></h2><p>Будем рады видеть вас в нашей студии.</p><div className="contact-list"><div><MapPin/><span><small>АДРЕС</small><b>{business.address}</b></span></div><div><Phone/><span><small>ТЕЛЕФОН</small><a href={`tel:${business.phoneRaw}`}>{business.phone}</a></span></div><div><Clock3/><span><small>РЕЖИМ РАБОТЫ</small><b>{business.hours}</b></span></div></div><div className="contact-social"><a href={business.telegram} target="_blank" rel="noreferrer">TELEGRAM <ArrowUpRight size={14}/></a><a href={business.whatsapp} target="_blank" rel="noreferrer">WHATSAPP <ArrowUpRight size={14}/></a><a href="#contacts">INSTAGRAM <Instagram size={14}/></a></div></div><div className="map-frame"><iframe title="Расположение APEX GARAGE" src={`https://www.google.com/maps?q=${encodeURIComponent(business.mapQuery)}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade"/><div className="map-overlay"><span>APEX GARAGE</span><small>YOUR DESTINATION</small></div></div></section>
    </main>
    <footer className="footer"><a className="brand" href="#home"><span className="brand-mark">A<span>.</span></span><span className="brand-name">APEX <b>GARAGE</b><small>PRECISION AUTOMOTIVE</small></span></a><span>© 2026 APEX GARAGE. ALL RIGHTS RESERVED.</span><a href="#home">BACK TO TOP ↑</a></footer>
    <BookingModal open={booking} onClose={() => setBooking(false)}/>
  </>
}
export default App
