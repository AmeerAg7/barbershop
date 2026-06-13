import { useMemo, useState } from 'react';
import { config, gallery, services, testimonials } from './data/siteData';

const waText = 'Hello EDI, I would like to book an appointment.';
const timeSlots = ['09:00','09:30','10:00','10:30','11:00','12:00','13:00','14:00','15:00','16:00','17:00','18:00','19:00'];

function scrollToBooking(){ document.getElementById('booking')?.scrollIntoView({ behavior:'smooth', block:'start' }); }
function whatsappLink(){ return `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(waText)}`; }

function Navbar(){
  return <header className="nav-shell">
    <a href="#home" className="brand"><span>EDI</span><small>BARBER STUDIO</small></a>
    <nav className="nav-links"><a href="#services">Services</a><a href="#gallery">Gallery</a><a href="#about">About</a><a href="#contact">Contact</a></nav>
    <button onClick={scrollToBooking} className="btn btn-gold small">Book Now</button>
  </header>
}

function Hero(){
  return <section id="home" className="hero section-pad">
    <div className="noise" />
    <div className="hero-copy reveal">
      <p className="eyebrow">Premium grooming • clean fades • sharp detail</p>
      <h1>Not just a haircut. <span>A signature.</span></h1>
      <p className="hero-text">EDI delivers modern fades, beard sculpting, and premium styling in a clean appointment-based barber experience.</p>
      <div className="hero-actions">
        <button onClick={scrollToBooking} className="btn btn-gold">Book Appointment</button>
        <a className="btn btn-ghost" href={whatsappLink()} target="_blank" rel="noreferrer">WhatsApp EDI</a>
      </div>
      <div className="hero-stats">
        <div><b>8+</b><span>Years experience</span></div>
        <div><b>1K+</b><span>Fresh clients</span></div>
        <div><b>5.0</b><span>Average rating</span></div>
      </div>
    </div>
    <div className="hero-visual reveal delay-1">
      <div className="portrait-card"><img src="/images/hero-barber.jpg" alt="EDI premium barber shop"/><div className="portrait-badge"><span>MASTER BARBER</span><b>EDI</b></div></div>
      <div className="floating-card top"><b>Sharp Fade</b><span>30 min</span></div>
      <div className="floating-card bottom"><b>Hair + Beard</b><span>Most booked</span></div>
    </div>
  </section>
}

function Services(){
  return <section id="services" className="section-pad services-section">
    <div className="section-head"><p className="eyebrow">Menu</p><h2>Services that look expensive.</h2><p>Prices and durations are editable from <code>src/data/siteData.js</code>.</p></div>
    <div className="services-grid">{services.map((s,i)=><article className="service-card reveal" style={{animationDelay:`${i*70}ms`}} key={s.name}>
      <div className="service-number">0{i+1}</div><h3>{s.name}</h3><p>{s.description}</p><div className="service-meta"><span>{s.duration} min</span><b>{s.price}</b></div>
    </article>)}</div>
  </section>
}

function Gallery(){
  return <section id="gallery" className="section-pad gallery-section">
    <div className="section-head"><p className="eyebrow">Work</p><h2>Gallery built to sell the cut.</h2></div>
    <div className="gallery-grid">{gallery.map((img,i)=><figure key={img} className={`gallery-item item-${i+1}`}><img src={img} alt={`EDI haircut style ${i+1}`}/><figcaption><b>EDI Style</b><span>View haircut</span></figcaption></figure>)}</div>
  </section>
}

function About(){
  return <section id="about" className="section-pad about-section">
    <div className="about-image"><img src="/images/about-edi.jpg" alt="EDI professional barber"/></div>
    <div className="about-copy"><p className="eyebrow">About EDI</p><h2>Precision barbering with a luxury studio feel.</h2><p>EDI focuses on clean fades, balanced shapes, sharp beard lines, and styles that fit the client. The goal is simple: walk out looking cleaner, sharper, and more confident.</p>
      <div className="about-points"><span>✓ Clean appointment flow</span><span>✓ Premium black & gold brand</span><span>✓ Mobile-first fast website</span></div>
    </div>
  </section>
}

function Testimonials(){
  return <section className="section-pad testimonials-section">
    <div className="section-head"><p className="eyebrow">Reviews</p><h2>What clients say.</h2></div>
    <div className="testimonial-grid">{testimonials.map(t=><article className="quote-card" key={t.name}><div className="stars">{'★'.repeat(t.rating)}</div><p>“{t.text}”</p><b>{t.name}</b></article>)}</div>
  </section>
}

function BookingForm(){
  const [form,setForm]=useState({name:'',phone:'',service:services[0]?.name || 'Haircut',date:'',time:''});
  const [status,setStatus]=useState('');
  const selectedService = useMemo(()=>services.find(s=>s.name===form.service),[form.service]);
  async function submit(e){
    e.preventDefault(); setStatus('Checking availability...');
    try{
      const r = await fetch(`${config.apiBaseUrl}/api/bookings`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(form)});
      const data = await r.json();
      if(!r.ok) throw new Error(data.message || 'Booking failed');
      setStatus('Appointment confirmed. It was added to Google Calendar.');
      setForm({name:'',phone:'',service:services[0]?.name || 'Haircut',date:'',time:''});
    }catch(err){ setStatus(err.message); }
  }
  return <section id="booking" className="section-pad booking-section">
    <div className="booking-panel">
      <div className="booking-copy"><p className="eyebrow">Book online</p><h2>Reserve your chair.</h2><p>Select a service, date, and time. The backend checks Google Calendar before confirming to prevent double booking.</p><div className="selected-service"><span>Selected</span><b>{selectedService?.name}</b><small>{selectedService?.duration} min • {selectedService?.price}</small></div></div>
      <form onSubmit={submit} className="booking-form">
        <input required placeholder="Full name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/>
        <input required placeholder="Phone number" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})}/>
        <select value={form.service} onChange={e=>setForm({...form,service:e.target.value})}>{services.map(s=><option key={s.name}>{s.name}</option>)}</select>
        <input required type="date" value={form.date} onChange={e=>setForm({...form,date:e.target.value})}/>
        <select required value={form.time} onChange={e=>setForm({...form,time:e.target.value})}><option value="">Choose time</option>{timeSlots.map(t=><option key={t}>{t}</option>)}</select>
        <button className="btn btn-gold full">Confirm Booking</button>
        {status && <p className="form-status">{status}</p>}
      </form>
    </div>
  </section>
}

function Contact(){
  return <section id="contact" className="section-pad contact-section">
    <div className="contact-card"><p className="eyebrow">Visit</p><h2>Contact & location</h2><div className="contact-lines"><p><b>Address:</b> {config.address}</p><p><b>Hours:</b> Sun–Thu 10:00–20:00 • Fri 10:00–16:00</p><p><b>Phone:</b> {config.phone}</p></div><a className="btn btn-ghost" href={whatsappLink()} target="_blank" rel="noreferrer">Message on WhatsApp</a></div>
    <iframe title="EDI Barber location" src={config.mapEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
  </section>
}

function Footer(){ return <footer className="footer"><b>EDI</b><span>Premium Barber Studio</span><div><a href={config.socials.instagram}>Instagram</a><a href={config.socials.facebook}>Facebook</a><a href={config.socials.tiktok}>TikTok</a></div><small>© {new Date().getFullYear()} EDI Barber. All rights reserved.</small></footer> }
function FloatingWhatsApp(){ return <a className="whatsapp-float" href={whatsappLink()} target="_blank" rel="noreferrer" aria-label="Contact EDI on WhatsApp">☎</a> }

export default function App(){ return <><Navbar/><main><Hero/><Services/><Gallery/><About/><Testimonials/><BookingForm/><Contact/></main><Footer/><FloatingWhatsApp/></> }
