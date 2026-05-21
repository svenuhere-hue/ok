const services = [
  ['🎵', 'Classical Music & Dance', 'Experience Hindustani and Carnatic ragas, Bharatanatyam, Kathak, and timeless stage traditions performed by dedicated maestros.'],
  ['🥁', 'Folk Music & Dance', 'From Lavani to Gondhal, IndoStage brings India’s rural and regional folk traditions to prestigious stages worldwide.'],
  ['✨', 'Conceptual & Fusion', 'Tradition meets innovation through fusion concerts, contemporary orchestration, and immersive cultural storytelling.'],
  ['🏛️', 'Corporate & Public Events', 'Bespoke cultural productions that turn corporate gatherings, public festivals, and ceremonies into memorable experiences.'],
  ['🎬', 'Film & Media Production', 'Compelling visual narratives, documentaries, and musical productions rooted in the soul of Indian culture.'],
  ['🪔', 'Training & Workshops', 'Immersive workshops led by gurus and contemporary masters to nurture the next generation of artists.'],
];
const gallery = [
  'https://i.ibb.co/twk4MRfR/Whats-App-Image-2026-02-06-at-10-06-19-PM.jpg',
  'https://i.ibb.co/RGGhtDmT/Whats-App-Image-2026-02-06-at-10-06-25-PM.jpg',
  'https://i.ibb.co/HTV6YX5P/Whats-App-Image-2026-02-06-at-10-06-38-PM.jpg',
  'https://i.ibb.co/mrs2YwxQ/Whats-App-Image-2026-02-06-at-10-06-18-PM-1.jpg',
  'https://i.ibb.co/whDWSR3R/Whats-App-Image-2026-02-06-at-10-06-40-PM.jpg',
  'https://i.ibb.co/GQzpL62k/Whats-App-Image-2026-02-06-at-10-06-31-PM.jpg',
];
const serviceCards = () => services.map(([icon, title, text]) => `
  <article class="service-card"><div class="icon">${icon}</div><h3>${title}</h3><p>${text}</p></article>
`).join('');
const routes = {
  '/': () => `
    <section class="hero page">
      <div class="hero-grid">
        <div>
          <p class="eyebrow">Presenting India’s Artistic Legacy</p>
          <h1>IndoStage</h1>
          <p class="hero-subtitle">Where Indian Heritage Meets Global Stages</p>
          <p class="lead">A premier cultural and entertainment company dedicated to presenting India’s rich artistic legacy to audiences across the world.</p>
          <div class="actions"><a class="btn primary" href="/contact" data-link>Begin Your Journey →</a><a class="btn light" href="/services" data-link>Explore Our Art</a></div>
        </div>
        <aside class="stat-card"><div class="stats">
          <div class="stat"><strong>15</strong><span>Performances</span></div><div class="stat"><strong>50</strong><span>Artists Network</span></div><div class="stat"><strong>5</strong><span>Years Experience</span></div><div class="stat"><strong>3</strong><span>Countries Reached</span></div>
        </div></aside>
      </div>
    </section>
    <section class="section alt"><div class="split"><div class="copy"><p class="eyebrow">Our Purpose</p><h2>Bridging Heritage & Innovation</h2><p>At IndoStage, India’s artistic traditions are living, breathing expressions of human creativity. Our vision is to become India’s leading cultural production house—connecting heritage with innovation, nurturing emerging talent, and delivering world-class artistic experiences that transcend borders.</p><div class="actions"><a class="btn dark" href="/about" data-link>Discover Our Story</a></div></div><div class="image-stack"><img src="https://res.cloudinary.com/dlcshzldd/image/upload/v1770437644/Gemini_Generated_Image_yfswe2yfswe2yfsw_z6l7tq.png" alt="Classical dancer"><div class="float-note">Culture grows when every artist is heard.</div></div></div></section>
    <section class="section"><div class="section-head"><p class="eyebrow">What We Offer</p><h2>Artistic services for modern stages</h2><p>From intimate recitals to grand productions, we curate experiences celebrating the full spectrum of India’s cultural magnificence.</p></div><div class="service-grid">${serviceCards()}</div></section>
    <section class="section dark"><div class="split"><div class="image-stack"><img src="https://images.unsplash.com/photo-1735891969992-1256311f791a?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Classical vocalist"></div><div class="copy"><p class="eyebrow">Global Aspirations</p><h2>Taking Indian artistry beyond borders</h2><p>We collaborate with festivals, cultural organisations, Indian embassies, tourism boards, and global corporate houses to create impactful experiences on world stages.</p><div class="actions"><a class="btn primary" href="/contact" data-link>Partner With Us</a></div></div></div></section>
    <section class="section"><div class="banner"><div><p class="eyebrow">Our Commitment</p><h2>Promoting new and rural talent</h2><p>IndoStage discovers, nurtures, and promotes artists from rural and underrepresented regions, offering dignified platforms and professional grooming.</p></div><a class="btn primary" href="/contact" data-link>Start a Conversation</a></div></section>
  `,
  '/about': () => `
    <section class="page-hero page"><p class="eyebrow">About IndoStage</p><h1>Culture with a contemporary pulse</h1><p>IndoStage Creative & Production Pvt. Ltd. is built to take Indian performing arts from intimate community spaces to national and international stages.</p></section>
    <section class="section alt"><div class="split"><div class="copy"><p class="eyebrow">Our Story</p><h2>Rooted in legacy. Designed for global stages.</h2><p>We believe India’s artistic traditions are not relics of the past but living forms of creativity. Our work connects classical discipline, folk energy, contemporary production, and artist-first representation.</p><p>Founded by Pradnya Kale in Maharashtra, IndoStage builds cultural productions, workshops, media concepts, and partnerships that help Indian artistry travel further.</p></div><img class="feature-image" src="https://res.cloudinary.com/dlcshzldd/image/upload/v1770437644/Gemini_Generated_Image_yfswe2yfswe2yfsw_z6l7tq.png" alt="Indian classical performer"></div></section>
    <section class="section"><div class="section-head"><p class="eyebrow">What drives us</p><h2>Our values</h2></div><div class="values"><article class="value-card"><h3>Authenticity</h3><p>Respecting the depth of Indian classical, folk, and spiritual performance traditions.</p></article><article class="value-card"><h3>Innovation</h3><p>Designing productions that feel premium, current, and stage-ready for modern audiences.</p></article><article class="value-card"><h3>Artist dignity</h3><p>Creating professional opportunities for emerging, rural, and underrepresented talent.</p></article></div></section>
  `,
  '/services': () => `
    <section class="page-hero page"><p class="eyebrow">Services</p><h1>Complete cultural production support</h1><p>From concept to curtain call, IndoStage curates artists, stories, music, stagecraft, media, and workshops for unforgettable cultural experiences.</p></section>
    <section class="section"><div class="service-grid">${serviceCards()}</div></section>
    <section class="section alt"><div class="banner"><div><h2>Need a custom cultural event?</h2><p>Tell us the audience, occasion, city, and mood. We will build the right artistic experience around it.</p></div><a class="btn primary" href="/contact" data-link>Plan With IndoStage</a></div></section>
  `,
  '/shivachatrapati': () => `
    <section class="page-hero production-hero page"><p class="eyebrow">A Grand Historical Musical</p><h1>Shivachatrapati<br><span style="color:#ffbd4d">Varasa Shauryacha</span></h1><p>“The Legacy of Bravery” — an epic saga of Maratha valor bringing the inspiring journey of Chhatrapati Shivaji Maharaj to life.</p><div class="actions"><a class="btn primary" href="/contact" data-link>Book Tickets Now →</a></div></section>
    <section class="section alt"><div class="split"><div class="copy"><p class="eyebrow">Relive History</p><h2>A theatrical celebration of courage</h2><p>Through powerful storytelling, stirring music, and spectacular performances, this musical drama celebrates the courage, wisdom, and indomitable spirit of Chhatrapati Shivaji Maharaj.</p><p>Witness the grandeur of the Maratha empire, the strategic brilliance of its battles, and the cultural renaissance that defined an era.</p></div><div class="values"><article class="timeline-card"><h3>World-Class Production</h3><p>Featuring over 50 artists and live musicians.</p></article><article class="timeline-card"><h3>Touring Across India</h3><p>Coming to Mumbai, Pune, and Nagpur soon.</p></article></div></div></section>
    <section class="section"><div class="section-head"><p class="eyebrow">Glimpses of Glory</p><h2>Moments from the stage</h2><p>Capturing the emotion, energy, and grandeur of the performance.</p></div><div class="gallery">${gallery.map((src, i) => `<img src="${src}" alt="Performance gallery image ${i + 1}">`).join('')}</div></section>
    <section class="section dark"><div class="banner"><div><h2>Experience the legacy live</h2><p>Secure your seats for an unforgettable evening of history, music, and theatre.</p></div><a class="btn primary" href="/contact" data-link>Check Show Dates</a></div></section>
  `,
  '/contact': () => `
    <section class="page-hero page"><p class="eyebrow">Contact</p><h1>Let’s create something extraordinary</h1><p>Planning a cultural event, seeking artistic collaboration, or looking to showcase talent? IndoStage would love to hear from you.</p></section>
    <section class="section"><div class="contact-grid"><div class="contact-card"><h2>Contact Us</h2><p><strong>Email</strong><br><a href="mailto:pradnya@indostage.in">pradnya@indostage.in</a></p><p><strong>Phone</strong><br><a href="tel:+918369845536">+91 836 984 5536</a></p><p><strong>Location</strong><br>Maharashtra, India</p><p><strong>Founder</strong><br>Pradnya Kale</p></div><form class="contact-form" action="mailto:pradnya@indostage.in" method="post" enctype="text/plain"><label>Name<input name="name" required></label><label>Email<input name="email" type="email" required></label><label>Message<textarea name="message" required></textarea></label><button class="btn primary" type="submit">Send Message</button></form></div></section>
  `,
};
function normalize(path) {
  const clean = path.replace(/\/$/, '') || '/';
  return routes[clean] ? clean : '/';
}
function render() {
  const path = normalize(window.location.pathname);
  document.querySelector('#app').innerHTML = routes[path]();
  document.querySelectorAll('.nav-links a').forEach((link) => {
    const href = normalize(new URL(link.href).pathname);
    link.classList.toggle('active', href === path);
  });
  document.querySelector('.nav-links').classList.remove('open');
  document.querySelector('.menu-toggle').setAttribute('aria-expanded', 'false');
  window.scrollTo({ top: 0, behavior: 'instant' });
}
document.addEventListener('click', (event) => {
  const link = event.target.closest('[data-link]');
  if (!link) return;
  const url = new URL(link.href);
  if (url.origin !== window.location.origin) return;
  event.preventDefault();
  history.pushState({}, '', url.pathname);
  render();
});
document.querySelector('.menu-toggle').addEventListener('click', () => {
  const nav = document.querySelector('.nav-links');
  nav.classList.toggle('open');
  document.querySelector('.menu-toggle').setAttribute('aria-expanded', String(nav.classList.contains('open')));
});
window.addEventListener('popstate', render);
render();
