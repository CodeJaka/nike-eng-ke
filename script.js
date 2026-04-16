/* =============================================
   NIKE ENGINEERING — nike-script.js
   SPA Router · 5 Pages · Solution Drill-Down
   ============================================= */

const EJS_PUBLIC_KEY  = "ns-lRFEs6kc2-THt4";
const EJS_SERVICE_ID  = "service_lj3fwhf";
const EJS_TEMPLATE_ID = "template_u0ncvp7";

/* =============================================
   SOLUTION DATA
   ============================================= */
const solutions = {
  solar: {
    title: "Solar PV Systems",
    subtitle: "Clean, affordable power for homes, businesses and communities.",
    icon: "fa-solar-panel",
    image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=1400&q=80",
    img2: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=600&q=80",
    img3: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=600&q=80",
    body: `<p>Nike Engineering designs, supplies, and installs comprehensive solar photovoltaic systems for residential, commercial, industrial, and institutional clients. Our solar team combines deep technical expertise with a commitment to after-sales support, ensuring your system delivers maximum value over its lifetime.</p>
    <p>We handle everything from site assessment and system sizing through to installation, commissioning, and grid interconnection. Our systems are built to IEC standards with premium tier-1 components and full warranty coverage.</p>`,
    list: ["Grid-tied rooftop solar systems","Off-grid solar with battery storage","Hybrid solar + backup power systems","Solar water pumping","Solar street and security lighting","Commercial & industrial solar farms","System monitoring and maintenance"]
  },
  electrical: {
    title: "Electrical Engineering",
    subtitle: "Full-spectrum electrical design, installation and commissioning.",
    icon: "fa-bolt",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1400&q=80",
    img2: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=600&q=80",
    img3: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80",
    body: `<p>Our electrical engineering team delivers end-to-end electrical solutions for buildings, industrial facilities, and infrastructure. From concept design through to commissioning and maintenance, we ensure safe, efficient, and compliant electrical systems.</p>
    <p>We are registered with the Energy and Petroleum Regulatory Authority (EPRA) and the Engineers Board of Kenya (EBK), and operate to international standards including IEC and BS 7671.</p>`,
    list: ["High and low voltage systems","Power distribution design","Transformer installation & maintenance","Motor control centers (MCC)","Lighting design (indoor & outdoor)","Emergency power and UPS systems","Power factor correction","Electrical audits and condition assessments"]
  },
  civil: {
    title: "Civil Engineering",
    subtitle: "Infrastructure that stands — roads, structures, and more.",
    icon: "fa-hard-hat",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1400&q=80",
    img2: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=600&q=80",
    img3: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=600&q=80",
    body: `<p>Nike Engineering's civil team delivers structural design, construction management, and infrastructure development across Kenya. We serve government agencies, private developers, and communities — bringing technical precision and local expertise to every project.</p>
    <p>Our civil engineers are registered with the Engineers Board of Kenya (EBK) and operate to Kenyan Standards and international codes of practice.</p>`,
    list: ["Structural design (RC, steel, masonry)","Building construction management","Road and pavement engineering","Water and drainage infrastructure","Foundation and geotechnical engineering","Construction supervision and QA/QC","Bills of quantities and cost estimation","Project management and scheduling"]
  },
  mechanical: {
    title: "Mechanical Engineering",
    subtitle: "Precision mechanical systems for industrial and commercial use.",
    icon: "fa-cogs",
    image: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=1400&q=80",
    img2: "https://images.unsplash.com/photo-1565514155721-7e7f08dc7f17?w=600&q=80",
    img3: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&q=80",
    body: `<p>From HVAC systems to industrial pipework, our mechanical engineering division provides comprehensive design, installation, and maintenance services for commercial buildings, hospitals, factories, and industrial plants.</p>
    <p>We combine rigorous engineering with hands-on project delivery — ensuring every mechanical system operates at peak performance from day one.</p>`,
    list: ["HVAC design and installation","Industrial pipework and plumbing","Fire suppression systems","Compressed air systems","Pump and motor installation","Mechanical maintenance contracts","Boiler and pressure vessel engineering","BMS (Building Management Systems)"]
  },
  control: {
    title: "Control & Instrumentation",
    subtitle: "Smart systems for process control, monitoring, and efficiency.",
    icon: "fa-microchip",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1400&q=80",
    img2: "https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7?w=600&q=80",
    img3: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80",
    body: `<p>Nike Engineering's Control & Instrumentation team designs and deploys intelligent systems that give clients real-time visibility and automated control over their operations. We serve water utilities, manufacturing plants, energy facilities, and smart buildings.</p>
    <p>Our solutions integrate the latest SCADA, PLC, and IIoT technologies to maximize operational efficiency, reduce downtime, and enable data-driven decision making.</p>`,
    list: ["SCADA systems design and implementation","PLC programming and integration","Process instrumentation and sensors","Industrial automation systems","Remote monitoring and telemetry","Control panel fabrication","Variable speed drives (VSD/VFD)","Calibration and validation services"]
  },
  security: {
    title: "Security & Surveillance",
    subtitle: "Intelligent security solutions that protect what matters most.",
    icon: "fa-shield-alt",
    image: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?w=1400&q=80",
    img2: "https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=600&q=80",
    img3: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
    body: `<p>From residential estates to large commercial complexes, Nike Engineering designs and installs comprehensive security and surveillance systems. Our solutions combine the latest IP camera technology, access control, and integrated alarm systems to deliver complete peace of mind.</p>
    <p>We design with scalability in mind, ensuring your security infrastructure can grow with your needs.</p>`,
    list: ["IP and HD CCTV systems","Access control systems (biometric, card, PIN)","Intruder alarm and detection systems","Electric fence and perimeter security","Intercom and video door entry","Central monitoring station integration","Smart home security automation","Annual maintenance contracts"]
  },
  automation: {
    title: "Automation & Smart Lighting",
    subtitle: "Intelligent environments that respond, adapt, and save energy.",
    icon: "fa-lightbulb",
    image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=1400&q=80",
    img2: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80",
    img3: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
    body: `<p>Nike Engineering delivers building automation and intelligent lighting solutions that transform spaces into responsive, efficient environments. Whether for luxury residences, hotels, offices, or industrial facilities, our systems reduce energy consumption and elevate occupant experience.</p>
    <p>We integrate KNX, DALI, and smart home protocols to create fully connected buildings that can be managed from any device, anywhere.</p>`,
    list: ["Smart home and office automation","DALI and KNX lighting control","Motion-activated and daylight-responsive lighting","LED retrofit and energy upgrades","Façade and landscape lighting design","Industrial automation (conveyors, manufacturing)","Energy management systems","Remote building management"]
  },
  petroleum: {
    title: "Petroleum Engineering",
    subtitle: "Downstream petroleum infrastructure — safe, compliant, and efficient.",
    icon: "fa-industry",
    image: "https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?w=1400&q=80",
    img2: "https://images.unsplash.com/photo-1569025690938-a00729c9e1f9?w=600&q=80",
    img3: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=600&q=80",
    body: `<p>Nike Engineering provides downstream petroleum engineering services for fuel stations, depots, and industrial fuel systems. Our team ensures full compliance with EPRA, NEMA, and relevant county authority requirements, from design through to commissioning and handover.</p>
    <p>We have extensive experience managing the complex multi-discipline requirements of petroleum infrastructure projects, including civil, electrical, instrumentation, and environmental elements.</p>`,
    list: ["Fuel station design and construction","Underground storage tank (UST) installation","Fuel dispensing and management systems","Fuel depot pipework and civil works","Environmental impact assessments (EIA)","EPRA licensing and compliance support","Cathodic protection systems","Petroleum facility maintenance"]
  }
};

/* =============================================
   PAGE TEMPLATES
   ============================================= */
const pages = {

  /* ==================== HOME ==================== */
  home: () => `
  <!-- HERO CAROUSEL -->
  <section class="hero">
    <div class="carousel-wrap">
      <div class="car-track" id="carTrack">

        <div class="carousel-slide active" style="background-image:url('https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=1600&q=80')">
          <div class="cs-overlay"></div>
          <div class="cs-content">
            <div class="cs-eyebrow"><i class="fas fa-bolt"></i> Renewable Energy · Nairobi, Kenya</div>
            <h1 class="cs-title">Powering <em>Africa's</em><br>Clean Future</h1>
            <p class="cs-sub">Nike Engineering leads East Africa in solar PV, electrical systems, and sustainable energy infrastructure — delivering results that last.</p>
            <div class="cs-actions">
              <a href="#" data-page="solutions" class="btn-primary"><i class="fas fa-cogs"></i> Our Solutions</a>
              <a href="#" data-page="contact" class="btn-outline-dark">Get a Quote</a>
            </div>
          </div>
        </div>

        <div class="carousel-slide" style="background-image:url('https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1600&q=80')">
          <div class="cs-overlay"></div>
          <div class="cs-content">
            <div class="cs-eyebrow"><i class="fas fa-hard-hat"></i> Civil & Structural · East Africa</div>
            <h1 class="cs-title">Built to <em>Perform</em><br>Built to Last</h1>
            <p class="cs-sub">From structural design to roads and water infrastructure — our civil team delivers precision-engineered projects on time and on budget.</p>
            <div class="cs-actions">
              <a href="#" data-page="projects" class="btn-primary"><i class="fas fa-hard-hat"></i> View Projects</a>
              <a href="#" data-page="contact" class="btn-outline-dark">Start a Project</a>
            </div>
          </div>
        </div>

        <div class="carousel-slide" style="background-image:url('https://images.unsplash.com/photo-1557597774-9d273605dfa9?w=1600&q=80')">
          <div class="cs-overlay"></div>
          <div class="cs-content">
            <div class="cs-eyebrow"><i class="fas fa-shield-alt"></i> Security & Surveillance · Nairobi</div>
            <h1 class="cs-title">Intelligent <em>Security</em><br>Everywhere</h1>
            <p class="cs-sub">Advanced CCTV, access control, and integrated security systems for homes, businesses, estates, and industrial facilities.</p>
            <div class="cs-actions">
              <a href="#" data-sol="security" class="btn-primary sol-detail-btn"><i class="fas fa-shield-alt"></i> Learn More</a>
              <a href="#" data-page="contact" class="btn-outline-dark">Free Consultation</a>
            </div>
          </div>
        </div>

        <div class="carousel-slide" style="background-image:url('https://images.unsplash.com/photo-1518770660439-4636190af475?w=1600&q=80')">
          <div class="cs-overlay"></div>
          <div class="cs-content">
            <div class="cs-eyebrow"><i class="fas fa-microchip"></i> Control & Automation · Industry 4.0</div>
            <h1 class="cs-title">Smart Systems<br>for <em>Smart</em> Business</h1>
            <p class="cs-sub">SCADA, PLC, building automation, and intelligent lighting — turning your facility into a data-driven, energy-efficient powerhouse.</p>
            <div class="cs-actions">
              <a href="#" data-sol="control" class="btn-primary sol-detail-btn"><i class="fas fa-microchip"></i> Explore</a>
              <a href="#" data-page="contact" class="btn-outline-dark">Talk to an Engineer</a>
            </div>
          </div>
        </div>

        <div class="carousel-slide" style="background-image:url('https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=1600&q=80')">
          <div class="cs-overlay"></div>
          <div class="cs-content">
            <div class="cs-eyebrow"><i class="fas fa-cogs"></i> Mechanical Engineering · Kenya</div>
            <h1 class="cs-title">Precision <em>Mechanical</em><br>Solutions</h1>
            <p class="cs-sub">HVAC, industrial pipework, fire suppression and building services — engineered to perform in Kenya's demanding environment.</p>
            <div class="cs-actions">
              <a href="#" data-sol="mechanical" class="btn-primary sol-detail-btn"><i class="fas fa-cogs"></i> Learn More</a>
              <a href="#" data-page="contact" class="btn-outline-dark">Get a Quote</a>
            </div>
          </div>
        </div>

      </div>

      <div class="car-controls">
        <button class="car-btn" id="carPrev"><i class="fas fa-chevron-left"></i></button>
        <div class="car-dots" id="carDots">
          <span class="car-dot active"></span>
          <span class="car-dot"></span>
          <span class="car-dot"></span>
          <span class="car-dot"></span>
          <span class="car-dot"></span>
        </div>
        <button class="car-btn" id="carNext"><i class="fas fa-chevron-right"></i></button>
      </div>
      <div class="car-progress"><div class="car-progress-bar" id="carProgressBar"></div></div>
    </div>

    <!-- Stats Bar -->
    <div class="hero-stats-bar">
      <div class="hsb-inner">
        <div class="hstat"><div class="hstat-num"><span class="counter" data-target="15">0</span><span class="hstat-unit">+</span></div><span class="hstat-label">Years Experience</span></div>
        <div class="hstat"><div class="hstat-num"><span class="counter" data-target="200">0</span><span class="hstat-unit">+</span></div><span class="hstat-label">Projects Completed</span></div>
        <div class="hstat"><div class="hstat-num"><span class="counter" data-target="8">0</span><span class="hstat-unit"></span></div><span class="hstat-label">Engineering Disciplines</span></div>
        <div class="hstat"><div class="hstat-num"><span class="counter" data-target="150">0</span><span class="hstat-unit">+</span></div><span class="hstat-label">Happy Clients</span></div>
        <div class="hstat"><div class="hstat-num"><span class="counter" data-target="47">0</span><span class="hstat-unit"></span></div><span class="hstat-label">MW Solar Installed</span></div>
      </div>
    </div>
  </section>

  <!-- SOLUTIONS PREVIEW -->
  <section class="solutions-home section">
    <div class="container">
      <div class="center-block">
        <div class="section-eyebrow">What We Do</div>
        <h2 class="section-title">Comprehensive <em>Engineering Solutions</em></h2>
        <p class="section-lead">Eight specialist disciplines. One trusted partner. Click any solution to learn more.</p>
      </div>
      <div class="sol-grid" style="margin-top:3rem;">
        ${Object.entries(solutions).map(([key,s]) => `
        <div class="sol-card" data-sol="${key}" style="cursor:pointer;">
          <div class="sol-card-img"><img src="${s.image}" alt="${s.title}" /></div>
          <div class="sol-card-body">
            <div class="sol-card-icon"><i class="fas ${s.icon}"></i></div>
            <h3>${s.title}</h3>
            <p>${s.subtitle}</p>
          </div>
          <div class="sol-card-arrow"><i class="fas fa-arrow-right"></i></div>
        </div>`).join('')}
      </div>
    </div>
  </section>

  <!-- WHY CHOOSE US -->
  <section class="why-section section">
    <div class="container">
      <div class="center-block">
        <div class="section-eyebrow">Why Choose Nike Engineering</div>
        <h2 class="section-title">Six Reasons Clients <em>Trust Us</em></h2>
        <p class="section-lead">We don't just meet requirements — we add value at every stage of your project.</p>
      </div>
      <div class="why-grid">
        <div class="why-card fade-up">
          <div class="why-num">01</div>
          <div class="why-icon"><i class="fas fa-award"></i></div>
          <h3>EBK & EPRA Registered</h3>
          <p>Fully licensed by the Engineers Board of Kenya and the Energy and Petroleum Regulatory Authority. You're always in safe, compliant hands.</p>
        </div>
        <div class="why-card fade-up">
          <div class="why-num">02</div>
          <div class="why-icon"><i class="fas fa-layer-group"></i></div>
          <h3>8 Disciplines, 1 Partner</h3>
          <p>From solar to civil to surveillance — our in-house team eliminates the complexity of managing multiple contractors. One call, total delivery.</p>
        </div>
        <div class="why-card fade-up">
          <div class="why-num">03</div>
          <div class="why-icon"><i class="fas fa-clock"></i></div>
          <h3>On-Time, Every Time</h3>
          <p>We operate with military precision. Detailed project scheduling, proactive communication, and dedicated site supervision ensure we hit every deadline.</p>
        </div>
        <div class="why-card fade-up">
          <div class="why-num">04</div>
          <div class="why-icon"><i class="fas fa-coins"></i></div>
          <h3>Affordable Excellence</h3>
          <p>Our mission is affordable, comprehensive engineering. We engineer smart — delivering world-class results at competitive prices without cutting corners.</p>
        </div>
        <div class="why-card fade-up">
          <div class="why-num">05</div>
          <div class="why-icon"><i class="fas fa-leaf"></i></div>
          <h3>Sustainability First</h3>
          <p>Every solution we design considers long-term environmental impact. From solar integration to responsible construction practices, we engineer for a greener Kenya.</p>
        </div>
        <div class="why-card fade-up">
          <div class="why-num">06</div>
          <div class="why-icon"><i class="fas fa-headset"></i></div>
          <h3>After-Sales Support</h3>
          <p>Our relationship doesn't end at handover. We offer maintenance contracts, 24/7 emergency response, and ongoing technical support for all installed systems.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- NUMBERS BAND -->
  <section class="numbers-band">
    <div class="numbers-bg"></div>
    <div class="numbers-bg-overlay"></div>
    <div class="container">
      <div class="numbers-grid">
        <div class="nstat"><div class="nstat-num"><span class="counter" data-target="15">0</span><span class="nstat-unit">+</span></div><span class="nstat-label">Years in Operation</span></div>
        <div class="nstat"><div class="nstat-num"><span class="counter" data-target="200">0</span><span class="nstat-unit">+</span></div><span class="nstat-label">Projects Delivered</span></div>
        <div class="nstat"><div class="nstat-num"><span class="counter" data-target="47">0</span><span class="nstat-unit">MW</span></div><span class="nstat-label">Solar Capacity Installed</span></div>
        <div class="nstat"><div class="nstat-num"><span class="counter" data-target="150">0</span><span class="nstat-unit">+</span></div><span class="nstat-label">Satisfied Clients</span></div>
        <div class="nstat"><div class="nstat-num"><span class="counter" data-target="8">0</span><span class="nstat-unit"></span></div><span class="nstat-label">Engineering Disciplines</span></div>
      </div>
    </div>
  </section>

  <!-- VISION + MISSION STRIP -->
  <section class="mission-vision section">
    <div class="container">
      <div class="mv-grid">
        <div class="mv-card fade-up">
          <div class="mv-tag">Our Vision</div>
          <h3>To Be the <em>Preferred Choice</em></h3>
          <p>To be the preferred choice for comprehensive engineering solutions, not just meeting customer needs but adding value — delivering outcomes that transform businesses and communities.</p>
          <a href="#" data-page="about" class="btn-outline-dark" style="margin-top:1.5rem;display:inline-flex;">Learn More <i class="fas fa-arrow-right"></i></a>
        </div>
        <div class="mv-card fade-up">
          <div class="mv-tag">Our Mission</div>
          <h3>Engineering for <em>Communities</em></h3>
          <p>To lead the way in providing affordable, comprehensive engineering solutions that help communities to flourish — accessible excellence for every client, every project, every time.</p>
          <a href="#" data-page="about" class="btn-outline-dark" style="margin-top:1.5rem;display:inline-flex;">Learn More <i class="fas fa-arrow-right"></i></a>
        </div>
      </div>
    </div>
  </section>

  <!-- CLIENTS BAND -->
  <section class="clients-band">
    <div class="container">
      <div class="center-block">
        <div class="section-eyebrow">Trusted By</div>
        <h2 class="section-title" style="font-size:1.75rem;">Our <em>Partners & Clients</em></h2>
      </div>
      <div class="clients-logos">
        <div class="client-logo"><i class="fas fa-landmark"></i> Kenya Government</div>
        <div class="client-logo"><i class="fas fa-city"></i> County Govts</div>
        <div class="client-logo"><i class="fas fa-solar-panel"></i> REREC</div>
        <div class="client-logo"><i class="fas fa-bolt"></i> KPLC</div>
        <div class="client-logo"><i class="fas fa-hard-hat"></i> NCA</div>
        <div class="client-logo"><i class="fas fa-leaf"></i> NEMA</div>
        <div class="client-logo"><i class="fas fa-industry"></i> EPRA</div>
        <div class="client-logo"><i class="fas fa-globe-africa"></i> World Bank</div>
      </div>
    </div>
  </section>

  <!-- CTA BAND -->
  <section class="cta-band">
    <div class="container">
      <div class="cta-inner">
        <div class="cta-copy">
          <h2>Ready to Start Your <em>Next Project?</em></h2>
          <p>Talk to our engineers today. Free consultation, no obligation.</p>
        </div>
        <div class="cta-btns">
          <a href="https://wa.me/254704717916?text=Hello%20Nike%20Engineering%2C%20I%20would%20like%20to%20discuss%20a%20project." target="_blank" class="btn-wa"><i class="fab fa-whatsapp"></i> WhatsApp Us</a>
          <a href="#" data-page="contact" class="btn-white">Get a Free Quote <i class="fas fa-arrow-right"></i></a>
        </div>
      </div>
    </div>
  </section>
  `,

  /* ==================== ABOUT ==================== */
  about: () => `
  <section class="page-hero" style="background-image:url('https://images.unsplash.com/photo-1497366216548-37526070297c?w=1400&q=80')">
    <div class="ph-dim"></div>
    <div class="container ph-body">
      <div class="section-eyebrow" style="color:var(--accent);">Who We Are</div>
      <h1 class="ph-title">About Nike <em>Engineering</em></h1>
      <p class="ph-sub">A leading engineering company — delivering comprehensive solutions that build a better Kenya.</p>
      <div class="breadcrumb"><a href="#" data-page="home">Home</a><i class="fas fa-chevron-right"></i><span>About</span></div>
    </div>
  </section>

  <section class="about-intro section">
    <div class="container">
      <div class="ai-grid">
        <div class="ai-visual fade-up">
          <img src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80" alt="Nike Engineering team" class="ai-img-main" />
          <div class="ai-badge"><span class="ai-badge-num">15+</span><span class="ai-badge-label">Years of Excellence</span></div>
          <img src="https://images.unsplash.com/photo-1509391366360-2e959784a276?w=400&q=80" alt="Solar project" class="ai-img-accent" />
        </div>
        <div class="ai-copy fade-up">
          <div class="section-eyebrow">Our Story</div>
          <h2 class="section-title">We Are Proud to Be a <em>Leading Engineering Company</em></h2>
          <p>Nike Civil Engineering Construction and Consultancy is a leading engineering company specializing in renewable energy, electrical engineering, and construction services. Founded and led by Eng. Ken, Nike Engineering has grown from a specialist electrical consultancy into a fully integrated multidisciplinary engineering firm serving clients across Kenya and East Africa.</p>
          <p>Headquartered at Ng'ao Road, Parklands, Nairobi, our team of certified engineers and technical specialists brings together deep expertise across eight engineering disciplines — delivering comprehensive solutions that add real value to our clients and the communities they serve.</p>
          <blockquote>"To be the preferred choice for comprehensive engineering solutions — not just meeting customer needs, but adding value."<br>— Eng. Ken, Founder</blockquote>
          <div style="display:flex;gap:1rem;flex-wrap:wrap;margin-top:2rem;">
            <a href="#" data-page="solutions" class="btn-primary">Our Solutions <i class="fas fa-arrow-right"></i></a>
            <a href="#" data-page="contact" class="btn-outline-green">Contact Us</a>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- NUMBERS -->
  <section class="numbers-band">
    <div class="numbers-bg" style="background-image:url('https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=1600&q=80')"></div>
    <div class="numbers-bg-overlay"></div>
    <div class="container">
      <div class="numbers-grid">
        <div class="nstat"><div class="nstat-num"><span class="counter" data-target="15">0</span><span class="nstat-unit">+</span></div><span class="nstat-label">Years Experience</span></div>
        <div class="nstat"><div class="nstat-num"><span class="counter" data-target="200">0</span><span class="nstat-unit">+</span></div><span class="nstat-label">Projects Completed</span></div>
        <div class="nstat"><div class="nstat-num"><span class="counter" data-target="47">0</span><span class="nstat-unit">MW</span></div><span class="nstat-label">Solar Installed</span></div>
        <div class="nstat"><div class="nstat-num"><span class="counter" data-target="150">0</span><span class="nstat-unit">+</span></div><span class="nstat-label">Clients Served</span></div>
        <div class="nstat"><div class="nstat-num"><span class="counter" data-target="8">0</span><span class="nstat-unit"></span></div><span class="nstat-label">Engineering Disciplines</span></div>
      </div>
    </div>
  </section>

  <!-- MISSION VISION -->
  <section class="mission-vision section">
    <div class="container">
      <div class="center-block" style="margin-bottom:3rem;">
        <div class="section-eyebrow" style="color:var(--accent);justify-content:center;">Our Purpose</div>
        <h2 class="section-title" style="color:var(--white);">Vision & <em>Mission</em></h2>
      </div>
      <div class="mv-grid">
        <div class="mv-card fade-up">
          <div class="mv-tag">Our Vision</div>
          <h3>The Preferred <em>Engineering Partner</em></h3>
          <p>To be the preferred choice for comprehensive engineering solutions — not just meeting customer needs but adding value. We see an East Africa where quality engineering is accessible to all, driving economic growth and community development.</p>
        </div>
        <div class="mv-card fade-up">
          <div class="mv-tag">Our Mission</div>
          <h3>Affordable, <em>Comprehensive</em> Solutions</h3>
          <p>To lead the way in providing affordable, comprehensive engineering solutions that help communities to flourish. Every project is an opportunity to make a lasting, positive impact on the people and places we serve.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- WHY CHOOSE US -->
  <section class="why-section section">
    <div class="container">
      <div class="center-block">
        <div class="section-eyebrow">Why Choose Us</div>
        <h2 class="section-title">Six Reasons to <em>Choose Nike Engineering</em></h2>
      </div>
      <div class="why-grid">
        <div class="why-card fade-up"><div class="why-num">01</div><div class="why-icon"><i class="fas fa-award"></i></div><h3>EBK & EPRA Licensed</h3><p>Fully registered and compliant with all regulatory bodies. Your projects are always in safe, certified hands.</p></div>
        <div class="why-card fade-up"><div class="why-num">02</div><div class="why-icon"><i class="fas fa-layer-group"></i></div><h3>8 Disciplines, 1 Partner</h3><p>Full multidisciplinary coverage eliminates the complexity of managing multiple contractors.</p></div>
        <div class="why-card fade-up"><div class="why-num">03</div><div class="why-icon"><i class="fas fa-clock"></i></div><h3>On-Time Delivery</h3><p>Detailed scheduling and dedicated supervision ensure every project hits its deadline.</p></div>
        <div class="why-card fade-up"><div class="why-num">04</div><div class="why-icon"><i class="fas fa-coins"></i></div><h3>Affordable Excellence</h3><p>World-class engineering at competitive prices — affordability is core to our mission.</p></div>
        <div class="why-card fade-up"><div class="why-num">05</div><div class="why-icon"><i class="fas fa-leaf"></i></div><h3>Sustainability Driven</h3><p>Every solution considers long-term environmental impact. We engineer for a greener future.</p></div>
        <div class="why-card fade-up"><div class="why-num">06</div><div class="why-icon"><i class="fas fa-headset"></i></div><h3>After-Sales Support</h3><p>Maintenance contracts, 24/7 emergency response, and ongoing technical support for all our systems.</p></div>
      </div>
    </div>
  </section>

  <!-- CTA -->
  <section class="cta-band">
    <div class="container">
      <div class="cta-inner">
        <div class="cta-copy"><h2>Partner With <em>Nike Engineering</em></h2><p>Let's build something exceptional together.</p></div>
        <div class="cta-btns">
          <a href="https://wa.me/254704717916" target="_blank" class="btn-wa"><i class="fab fa-whatsapp"></i> WhatsApp Us</a>
          <a href="#" data-page="contact" class="btn-white">Contact Us <i class="fas fa-arrow-right"></i></a>
        </div>
      </div>
    </div>
  </section>
  `,

  /* ==================== SOLUTIONS ==================== */
  solutions: (activeSol) => `
  <section class="page-hero" style="background-image:url('https://images.unsplash.com/photo-1518770660439-4636190af475?w=1400&q=80')">
    <div class="ph-dim"></div>
    <div class="container ph-body">
      <div class="section-eyebrow" style="color:var(--accent);">What We Offer</div>
      <h1 class="ph-title">Our Engineering <em>Solutions</em></h1>
      <p class="ph-sub">Eight specialist disciplines. Hover to explore. Click to dive deep.</p>
      <div class="breadcrumb"><a href="#" data-page="home">Home</a><i class="fas fa-chevron-right"></i><span>Solutions</span></div>
    </div>
  </section>

  <!-- Solution Index -->
  <div id="solIndex" class="${activeSol ? 'sol-detail-hidden' : ''}">
    <section class="solutions-page section">
      <div class="container">
        <div class="center-block" style="margin-bottom:3rem;">
          <div class="section-eyebrow">All Solutions</div>
          <h2 class="section-title">Hover to Explore. <em>Click to Learn More.</em></h2>
          <p class="section-lead">Select any solution below for full details on scope, deliverables, and case studies.</p>
        </div>
        <div class="sol-index">
          ${Object.entries(solutions).map(([key,s]) => `
          <div class="sol-index-card" data-sol="${key}">
            <div class="sol-index-card-bg" style="background-image:url('${s.image}')"></div>
            <div class="sol-index-card-body">
              <div class="sic-icon"><i class="fas ${s.icon}"></i></div>
              <div class="sic-title">${s.title}</div>
              <ul class="sic-hover-list">
                ${s.list.slice(0,4).map(item => `<li>${item}</li>`).join('')}
              </ul>
              <div class="sic-cta">View Details <i class="fas fa-arrow-right"></i></div>
            </div>
          </div>`).join('')}
        </div>
      </div>
    </section>
  </div>

  <!-- Solution Detail (hidden until click) -->
  <div id="solDetailWrap" style="display:${activeSol ? 'block' : 'none'}">
    ${activeSol ? renderSolDetail(activeSol) : ''}
  </div>

  <section class="cta-band">
    <div class="container">
      <div class="cta-inner">
        <div class="cta-copy"><h2>Need a Custom <em>Solution?</em></h2><p>Talk to our engineers — we'll design the right approach for your specific challenge.</p></div>
        <div class="cta-btns">
          <a href="https://wa.me/254704717916" target="_blank" class="btn-wa"><i class="fab fa-whatsapp"></i> WhatsApp Now</a>
          <a href="#" data-page="contact" class="btn-white">Get a Quote <i class="fas fa-arrow-right"></i></a>
        </div>
      </div>
    </div>
  </section>
  `,

  /* ==================== PROJECTS ==================== */
  projects: () => `
  <section class="page-hero" style="background-image:url('https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1400&q=80')">
    <div class="ph-dim"></div>
    <div class="container ph-body">
      <div class="section-eyebrow" style="color:var(--accent);">Our Portfolio</div>
      <h1 class="ph-title">Projects That <em>Define Us</em></h1>
      <p class="ph-sub">Over 200 projects across Kenya — each a testament to engineering excellence.</p>
      <div class="breadcrumb"><a href="#" data-page="home">Home</a><i class="fas fa-chevron-right"></i><span>Projects</span></div>
    </div>
  </section>

  <section class="projects-section section">
    <div class="container">
      <div class="projects-filter">
        <button class="filter-btn active" data-filter="all">All Projects</button>
        <button class="filter-btn" data-filter="solar">Solar</button>
        <button class="filter-btn" data-filter="electrical">Electrical</button>
        <button class="filter-btn" data-filter="civil">Civil</button>
        <button class="filter-btn" data-filter="security">Security</button>
        <button class="filter-btn" data-filter="mechanical">Mechanical</button>
        <button class="filter-btn" data-filter="automation">Automation</button>
      </div>

      <div class="proj-grid" id="projGrid">

        <!-- SOLAR -->
        <div class="proj-card wide" data-cat="solar">
          <div class="proj-img"><img src="https://images.unsplash.com/photo-1509391366360-2e959784a276?w=900&q=80" alt="Solar farm" /></div>
          <div class="proj-overlay"><span class="proj-tag">Solar PV</span><h4>Machakos County Solar Farm</h4><p>2.5MW grid-tied commercial solar plant — full EPC delivery including civil, electrical, and commissioning.</p></div>
        </div>
        <div class="proj-card" data-cat="solar">
          <div class="proj-img"><img src="https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=600&q=80" alt="Wind and solar" /></div>
          <div class="proj-overlay"><span class="proj-tag">Renewable Energy</span><h4>Nakuru Schools Solar Programme</h4><p>250kW off-grid solar across 5 secondary schools — powering labs, libraries, and dormitories.</p></div>
        </div>
        <div class="proj-card" data-cat="solar">
          <div class="proj-img"><img src="https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=600&q=80" alt="Rooftop solar" /></div>
          <div class="proj-overlay"><span class="proj-tag">Solar PV</span><h4>Karen Estate Rooftop Solar</h4><p>60 units fitted with 8kW hybrid rooftop systems + battery storage, Nairobi.</p></div>
        </div>
        <div class="proj-card" data-cat="solar">
          <div class="proj-img"><img src="https://images.unsplash.com/photo-1597983703387-ccab9a5e3e26?w=600&q=80" alt="Hospital solar" /></div>
          <div class="proj-overlay"><span class="proj-tag">Solar PV</span><h4>Bungoma Hospital Solar</h4><p>100kW solar + 300kWh battery bank ensuring 24hr power for medical operations.</p></div>
        </div>

        <!-- ELECTRICAL -->
        <div class="proj-card wide" data-cat="electrical">
          <div class="proj-img"><img src="https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=900&q=80" alt="Power distribution" /></div>
          <div class="proj-overlay"><span class="proj-tag">Electrical</span><h4>Westlands Mixed-Use HV Installation</h4><p>Complete 33kV/11kV substation and LV distribution system for 15-floor commercial tower, Nairobi.</p></div>
        </div>
        <div class="proj-card" data-cat="electrical">
          <div class="proj-img"><img src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80" alt="Office wiring" /></div>
          <div class="proj-overlay"><span class="proj-tag">Electrical</span><h4>Upperhill Office Park</h4><p>Full electrical fit-out for 4-building office campus — panels, wiring, UPS, and fire alarm.</p></div>
        </div>
        <div class="proj-card" data-cat="electrical">
          <div class="proj-img"><img src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80" alt="Factory electrical" /></div>
          <div class="proj-overlay"><span class="proj-tag">Electrical</span><h4>Athi River Factory Electrification</h4><p>Industrial MCC and motor control for manufacturing plant — 2MW connected load.</p></div>
        </div>

        <!-- CIVIL -->
        <div class="proj-card" data-cat="civil">
          <div class="proj-img"><img src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80" alt="Building construction" /></div>
          <div class="proj-overlay"><span class="proj-tag">Civil Engineering</span><h4>Kiambu County Office Block</h4><p>6-storey reinforced concrete office building — structural design and construction management.</p></div>
        </div>
        <div class="proj-card wide" data-cat="civil">
          <div class="proj-img"><img src="https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=900&q=80" alt="Road" /></div>
          <div class="proj-overlay"><span class="proj-tag">Civil Engineering</span><h4>Meru Urban Road Rehabilitation</h4><p>3.8km urban road network rehabilitation — pavement, drainage, kerbs, and streetlighting.</p></div>
        </div>
        <div class="proj-card" data-cat="civil">
          <div class="proj-img"><img src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=600&q=80" alt="Infrastructure" /></div>
          <div class="proj-overlay"><span class="proj-tag">Civil Engineering</span><h4>Ruiru Industrial Estate Infrastructure</h4><p>Site roads, drainage and utilities infrastructure for 40-acre industrial park development.</p></div>
        </div>

        <!-- SECURITY -->
        <div class="proj-card wide" data-cat="security">
          <div class="proj-img"><img src="https://images.unsplash.com/photo-1557597774-9d273605dfa9?w=900&q=80" alt="Security cameras" /></div>
          <div class="proj-overlay"><span class="proj-tag">Security & Surveillance</span><h4>Garden City Mall CCTV Upgrade</h4><p>256-camera IP CCTV system with AI analytics, 24/7 recording, and central NOC integration.</p></div>
        </div>
        <div class="proj-card" data-cat="security">
          <div class="proj-img"><img src="https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=600&q=80" alt="Access control" /></div>
          <div class="proj-overlay"><span class="proj-tag">Security</span><h4>Nairobi University Access Control</h4><p>Biometric access control for 18 buildings, 3,200 users — integrated with existing CCTV.</p></div>
        </div>
        <div class="proj-card" data-cat="security">
          <div class="proj-img"><img src="https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=600&q=80" alt="Estate security" /></div>
          <div class="proj-overlay"><span class="proj-tag">Security</span><h4>Runda Estate Perimeter Security</h4><p>Electric fence, CCTV, and intercom system for 120-unit gated estate, Runda Nairobi.</p></div>
        </div>

        <!-- MECHANICAL -->
        <div class="proj-card" data-cat="mechanical">
          <div class="proj-img"><img src="https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=600&q=80" alt="Mechanical" /></div>
          <div class="proj-overlay"><span class="proj-tag">Mechanical</span><h4>Nairobi Hospital HVAC</h4><p>Full HVAC system for 8-floor hospital extension — air handling units, chillers, and BMS integration.</p></div>
        </div>
        <div class="proj-card wide" data-cat="mechanical">
          <div class="proj-img"><img src="https://images.unsplash.com/photo-1565514155721-7e7f08dc7f17?w=900&q=80" alt="Industrial mechanical" /></div>
          <div class="proj-overlay"><span class="proj-tag">Mechanical</span><h4>Thika Industrial Pipework</h4><p>Compressed air, process water, and steam pipework for FMCG manufacturing plant, Thika.</p></div>
        </div>

        <!-- AUTOMATION -->
        <div class="proj-card wide" data-cat="automation">
          <div class="proj-img"><img src="https://images.unsplash.com/photo-1518770660439-4636190af475?w=900&q=80" alt="Automation" /></div>
          <div class="proj-overlay"><span class="proj-tag">Automation & Lighting</span><h4>Radisson Blu Smart Lighting</h4><p>Full DALI intelligent lighting system with scene control, daylight harvesting — 35% energy saving.</p></div>
        </div>
        <div class="proj-card" data-cat="automation">
          <div class="proj-img"><img src="https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7?w=600&q=80" alt="Control room" /></div>
          <div class="proj-overlay"><span class="proj-tag">Control & Instrumentation</span><h4>Nairobi Water SCADA</h4><p>SCADA telemetry system for water treatment plant monitoring across 12 remote outstations.</p></div>
        </div>
        <div class="proj-card" data-cat="automation">
          <div class="proj-img"><img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80" alt="Smart home" /></div>
          <div class="proj-overlay"><span class="proj-tag">Automation</span><h4>Muthaiga Smart Homes</h4><p>KNX home automation for 12 luxury villas — lighting, HVAC, security, and AV integration.</p></div>
        </div>

      </div>
    </div>
  </section>

  <section class="cta-band">
    <div class="container">
      <div class="cta-inner">
        <div class="cta-copy"><h2>Have a Project in <em>Mind?</em></h2><p>Let's scope it together. Free consultation available.</p></div>
        <div class="cta-btns">
          <a href="https://wa.me/254704717916" target="_blank" class="btn-wa"><i class="fab fa-whatsapp"></i> WhatsApp Now</a>
          <a href="#" data-page="contact" class="btn-white">Start a Project <i class="fas fa-arrow-right"></i></a>
        </div>
      </div>
    </div>
  </section>
  `,

  /* ==================== CONTACT ==================== */
  contact: () => `
  <section class="page-hero" style="background-image:url('https://images.unsplash.com/photo-1497366216548-37526070297c?w=1400&q=80')">
    <div class="ph-dim"></div>
    <div class="container ph-body">
      <div class="section-eyebrow" style="color:var(--accent);">Get In Touch</div>
      <h1 class="ph-title">Contact <em>Nike Engineering</em></h1>
      <p class="ph-sub">Reach our team in Parklands, Nairobi. We respond within one business day.</p>
      <div class="breadcrumb"><a href="#" data-page="home">Home</a><i class="fas fa-chevron-right"></i><span>Contact</span></div>
    </div>
  </section>

  <section class="contact-page section">
    <div class="container">
      <div class="contact-grid">
        <!-- Info -->
        <div class="cp-info fade-up">
          <h3>Reach Our <em>Engineering Team</em></h3>
          <p>Our engineers are available Monday to Friday, 8am–5pm. For urgent matters, WhatsApp is fastest. We serve clients across Kenya and beyond.</p>
          <div class="cp-cards">
            <div class="cp-card">
              <div class="cp-card-icon"><i class="fas fa-map-marker-alt"></i></div>
              <div><strong>Office Address</strong><span>Ng'ao Road, Parklands,<br>Nairobi, Kenya</span></div>
            </div>
            <div class="cp-card">
              <div class="cp-card-icon"><i class="fas fa-phone"></i></div>
              <div><strong>Phone Numbers</strong><a href="tel:+254704717916" style="display:block;">+254 704 717 916</a><a href="tel:+254728001636">+254 728 001 636</a></div>
            </div>
            <div class="cp-card">
              <div class="cp-card-icon"><i class="fas fa-envelope"></i></div>
              <div><strong>Email Addresses</strong><a href="mailto:info@nike.co.ke" style="display:block;">info@nike.co.ke</a><a href="mailto:nikeconstruction@gmail.com">nikeconstruction@gmail.com</a></div>
            </div>
            <div class="cp-card">
              <div class="cp-card-icon"><i class="fas fa-clock"></i></div>
              <div><strong>Working Hours</strong><span>Monday – Friday: 08:00 – 17:00<br>Weekends: Closed</span></div>
            </div>
            <div class="cp-card">
              <div class="cp-card-icon" style="background:rgba(37,211,102,0.12);color:#25d366;"><i class="fab fa-whatsapp"></i></div>
              <div><strong>WhatsApp</strong><a href="https://wa.me/254704717916?text=Hello%20Nike%20Engineering%2C%20I%20would%20like%20to%20discuss%20a%20project." target="_blank" style="color:#25d366;font-weight:600;display:inline-flex;align-items:center;gap:0.4rem;">Chat With Our Team <i class="fas fa-external-link-alt" style="font-size:0.75rem;"></i></a></div>
            </div>
          </div>
          <div class="cp-map">
            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.792079068657!2d36.82018731475449!3d-1.2714289359741!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f173b1a9e5b3f%3A0x5d4f3fbf9e9e4b9c!2sParklands%2C%20Nairobi!5e0!3m2!1sen!2ske!4v1620000000000!5m2!1sen!2ske" width="100%" height="260" style="border:0;filter:grayscale(0.3) contrast(1.1);" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
          </div>
        </div>

        <!-- Form -->
        <div class="cp-form-wrap fade-up">
          <div class="cpf-head">
            <h3>Send Us an <em>Enquiry</em></h3>
            <p>Fill in the form and we'll get back to you within 24 hours.</p>
          </div>
          <form id="contactForm" onsubmit="return false;">
            <div class="form-row">
              <div class="form-group"><label>Full Name <span>*</span></label><input type="text" name="from_name" placeholder="Your full name" required /></div>
              <div class="form-group"><label>Email <span>*</span></label><input type="email" name="from_email" placeholder="your@email.com" required /></div>
            </div>
            <div class="form-row">
              <div class="form-group"><label>Phone</label><input type="tel" name="phone_number" placeholder="+254 700 000 000" /></div>
              <div class="form-group"><label>Service Interest</label>
                <select name="service_interest">
                  <option value="">Select a solution</option>
                  <option>Solar PV Systems</option>
                  <option>Electrical Engineering</option>
                  <option>Civil Engineering</option>
                  <option>Mechanical Engineering</option>
                  <option>Control & Instrumentation</option>
                  <option>Security & Surveillance</option>
                  <option>Automation & Smart Lighting</option>
                  <option>Petroleum Engineering</option>
                  <option>Other</option>
                </select>
              </div>
            </div>
            <div class="form-group"><label>Project Description <span>*</span></label><textarea name="project_desc" rows="5" placeholder="Tell us about your project or enquiry..." required></textarea></div>
            <button type="submit" class="btn-primary btn-submit" id="cfBtn"><span id="cfTxt">Send Enquiry</span> <i class="fas fa-paper-plane"></i></button>
            <div id="formSuccess" class="form-success"><i class="fas fa-check-circle"></i> Thank you! We'll be in touch within 24 hours.</div>
          </form>
        </div>
      </div>
    </div>
  </section>

  <!-- Quick Solutions Strip -->
  <section style="background:var(--midnight);padding:64px 0;">
    <div class="container">
      <div class="center-block" style="margin-bottom:2.5rem;">
        <div class="section-eyebrow" style="color:var(--accent);justify-content:center;">Quick Links</div>
        <h2 class="section-title" style="color:var(--white);font-size:1.75rem;">Explore Our <em>Solutions</em></h2>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:1rem;justify-content:center;">
        ${Object.entries(solutions).map(([key,s]) => `
        <div class="sol-index-card" data-sol="${key}" style="min-height:140px;width:160px;cursor:pointer;">
          <div class="sol-index-card-bg" style="background-image:url('${s.image}')"></div>
          <div class="sol-index-card-body" style="padding:1.25rem 1rem;">
            <div class="sic-icon" style="margin-bottom:0.5rem;"><i class="fas ${s.icon}"></i></div>
            <div class="sic-title" style="font-size:0.82rem;">${s.title}</div>
          </div>
        </div>`).join('')}
      </div>
    </div>
  </section>
  `
};

/* =============================================
   SOLUTION DETAIL RENDERER
   ============================================= */
function renderSolDetail(key) {
  const s = solutions[key];
  if (!s) return '';
  return `
  <section class="sol-detail-hero">
    <div class="sdh-bg" style="background-image:url('${s.image}')"></div>
    <div class="container sdh-content">
      <div class="sdh-back" id="backToSolutions"><i class="fas fa-arrow-left"></i> Back to All Solutions</div>
      <div class="section-eyebrow" style="color:var(--accent);">${s.title}</div>
      <h2 class="sdh-title">${s.title.split(' ')[0]} <em>${s.title.split(' ').slice(1).join(' ')}</em></h2>
      <p style="color:rgba(255,255,255,0.7);font-size:1rem;margin-top:0.75rem;max-width:520px;">${s.subtitle}</p>
    </div>
  </section>
  <section class="sol-detail-body">
    <div class="container sdb-grid">
      <div class="sdb-images fade-up">
        <img src="${s.image}" alt="${s.title}" class="sdb-main-img" />
        <div class="sdb-sub-grid">
          <img src="${s.img2}" alt="${s.title} detail" />
          <img src="${s.img3}" alt="${s.title} application" />
        </div>
      </div>
      <div class="sdb-copy fade-up">
        <div class="section-eyebrow">Overview</div>
        <h3 class="section-title" style="font-size:2rem;">${s.title} by <em>Nike Engineering</em></h3>
        ${s.body}
        <ul class="sdb-list">${s.list.map(item => `<li>${item}</li>`).join('')}</ul>
        <div style="display:flex;gap:1rem;flex-wrap:wrap;">
          <a href="#" data-page="contact" class="btn-primary">Get a Quote <i class="fas fa-arrow-right"></i></a>
          <a href="https://wa.me/254704717916?text=Hello%2C%20I%20need%20more%20info%20on%20${encodeURIComponent(s.title)}" target="_blank" class="btn-wa"><i class="fab fa-whatsapp"></i> WhatsApp Us</a>
        </div>
      </div>
    </div>
  </section>`;
}

/* =============================================
   SPA ROUTER
   ============================================= */
let currentPage = 'home';

function navigateTo(page, extra) {
  if (!pages[page]) page = 'home';
  currentPage = page;
  const app = document.getElementById('app');
  app.style.opacity = '0';
  setTimeout(() => {
    app.innerHTML = pages[page](extra);
    app.style.opacity = '1';
    window.scrollTo({ top: 0, behavior: 'smooth' });
    initPage();
    updateNav(page);
  }, 200);
}

function updateNav(page) {
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.classList.toggle('active-link', a.dataset.page === page);
  });
}

/* =============================================
   INIT PAGE
   ============================================= */
function initPage() {
  // [data-page] links inside #app
  document.querySelectorAll('#app [data-page]').forEach(el => {
    el.addEventListener('click', e => {
      e.preventDefault();
      navigateTo(el.dataset.page);
      closeMenu();
    });
  });

  // Solution index cards → drill down
  document.querySelectorAll('[data-sol]').forEach(el => {
    el.addEventListener('click', e => {
      e.preventDefault();
      const solKey = el.dataset.sol;
      if (!solutions[solKey]) return;
      openSolutionDetail(solKey);
    });
  });

  // Back to solutions
  document.getElementById('backToSolutions')?.addEventListener('click', () => {
    const indexEl = document.getElementById('solIndex');
    const detailEl = document.getElementById('solDetailWrap');
    if (indexEl) indexEl.style.display = 'block';
    if (detailEl) { detailEl.innerHTML = ''; detailEl.style.display = 'none'; }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  initFade();
  initCounters();
  if (currentPage === 'home') initCarousel();
  if (currentPage === 'projects') initFilter();
  if (currentPage === 'contact') initForm();
}

function openSolutionDetail(solKey) {
  // If on solutions page, toggle in-page
  if (currentPage === 'solutions') {
    const indexEl = document.getElementById('solIndex');
    const detailEl = document.getElementById('solDetailWrap');
    if (!indexEl || !detailEl) { navigateTo('solutions', solKey); return; }
    indexEl.style.display = 'none';
    detailEl.innerHTML = renderSolDetail(solKey);
    detailEl.style.display = 'block';
    window.scrollTo({ top: 0, behavior: 'smooth' });
    // re-bind back btn and form/fade
    document.getElementById('backToSolutions')?.addEventListener('click', () => {
      indexEl.style.display = 'block';
      detailEl.innerHTML = ''; detailEl.style.display = 'none';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    document.querySelectorAll('#app [data-page]').forEach(el => {
      el.addEventListener('click', e => { e.preventDefault(); navigateTo(el.dataset.page); closeMenu(); });
    });
    document.querySelectorAll('#app [data-wa]').forEach(el => {});
    initFade();
  } else {
    // Navigate to solutions page with detail open
    currentPage = 'solutions';
    const app = document.getElementById('app');
    app.style.opacity = '0';
    setTimeout(() => {
      app.innerHTML = pages['solutions'](solKey);
      app.style.opacity = '1';
      window.scrollTo({ top: 0, behavior: 'smooth' });
      initPage();
      updateNav('solutions');
    }, 200);
  }
}

/* =============================================
   CAROUSEL
   ============================================= */
function initCarousel() {
  const track    = document.getElementById('carTrack');
  if (!track) return;
  const slides   = track.querySelectorAll('.carousel-slide');
  const dots     = document.querySelectorAll('.car-dot');
  const progress = document.getElementById('carProgressBar');
  let current = 0, autoTimer, DURATION = 5500;

  function goTo(idx) {
    slides[current].classList.remove('active');
    dots[current].classList.remove('active');
    current = (idx + slides.length) % slides.length;
    slides[current].classList.add('active');
    dots[current].classList.add('active');
    resetProg();
  }

  function resetProg() {
    if (!progress) return;
    progress.style.transition = 'none'; progress.style.width = '0%';
    requestAnimationFrame(() => requestAnimationFrame(() => {
      progress.style.transition = `width ${DURATION}ms linear`;
      progress.style.width = '100%';
    }));
  }

  function start() { autoTimer = setInterval(() => goTo(current + 1), DURATION); }

  document.getElementById('carNext')?.addEventListener('click', () => { clearInterval(autoTimer); goTo(current + 1); start(); });
  document.getElementById('carPrev')?.addEventListener('click', () => { clearInterval(autoTimer); goTo(current - 1); start(); });
  dots.forEach((d, i) => d.addEventListener('click', () => { clearInterval(autoTimer); goTo(i); start(); }));

  // Swipe
  let tx = 0;
  track.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', e => {
    const diff = tx - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) { clearInterval(autoTimer); goTo(current + (diff > 0 ? 1 : -1)); start(); }
  });

  resetProg(); start();
}

/* =============================================
   FILTER
   ============================================= */
function initFilter() {
  const btns  = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.proj-card');
  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const f = btn.dataset.filter;
      cards.forEach(c => {
        const show = f === 'all' || c.dataset.cat === f;
        c.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
        if (show) { c.style.opacity = '1'; c.style.transform = 'scale(1)'; c.style.display = ''; }
        else { c.style.opacity = '0'; c.style.transform = 'scale(0.96)'; setTimeout(() => { if (!btn.classList.contains('active') || f === 'all') return; if (c.dataset.cat !== f) c.style.display = 'none'; }, 300); }
      });
    });
  });
}

/* =============================================
   CONTACT FORM
   ============================================= */
function initForm() {
  (function(){ emailjs.init(EJS_PUBLIC_KEY); })();
  const form = document.getElementById('contactForm');
  const suc  = document.getElementById('formSuccess');
  if (!form) return;
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    const btn = document.getElementById('cfBtn');
    const txt = document.getElementById('cfTxt');
    txt.innerText = 'Sending...'; btn.disabled = true; btn.style.opacity = '0.7';
    emailjs.sendForm(EJS_SERVICE_ID, EJS_TEMPLATE_ID, this).then(() => {
      suc.style.display = 'block';
      txt.innerText = 'Sent!';
      form.reset();
      setTimeout(() => { suc.style.display = 'none'; txt.innerText = 'Send Enquiry'; btn.disabled = false; btn.style.opacity = '1'; }, 5000);
    }, () => {
      alert('Oops! Something went wrong. Please try again.');
      txt.innerText = 'Send Enquiry'; btn.disabled = false; btn.style.opacity = '1';
    });
  });
}

/* =============================================
   FADE ANIMATIONS
   ============================================= */
function initFade() {
  const els = document.querySelectorAll('.fade-up');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); obs.unobserve(entry.target); }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  els.forEach((el, i) => { el.style.transitionDelay = `${(i % 4) * 80}ms`; obs.observe(el); });

  // Auto-add to common selectors
  const auto = ['.sol-card', '.why-card', '.proj-card', '.mv-card', '.cp-card', '.sol-index-card', '.client-logo'];
  auto.forEach(sel => {
    document.querySelectorAll(sel).forEach((el, i) => {
      if (!el.classList.contains('fade-up')) {
        el.classList.add('fade-up');
        el.style.transitionDelay = `${i * 60}ms`;
        obs.observe(el);
      }
    });
  });
}

/* =============================================
   COUNTERS
   ============================================= */
function initCounters() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.dataset.counted) {
        entry.target.dataset.counted = true;
        const target = parseInt(entry.target.dataset.target);
        const step = target / (1800 / 16);
        let cur = 0;
        const t = setInterval(() => {
          cur += step;
          if (cur >= target) { entry.target.textContent = target; clearInterval(t); }
          else entry.target.textContent = Math.floor(cur);
        }, 16);
      }
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('.counter').forEach(el => obs.observe(el));
}

/* =============================================
   NAVBAR
   ============================================= */
function closeMenu() {
  document.getElementById('navLinks').classList.remove('open');
  resetHam();
}
function resetHam() {
  const spans = document.getElementById('hamburger').querySelectorAll('span');
  spans[0].style.transform = ''; spans[1].style.opacity = ''; spans[2].style.transform = '';
}

document.addEventListener('DOMContentLoaded', () => {
  const navbar = document.getElementById('navbar');
  const topbarEl = document.getElementById('topbar');

  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY > 80;
    navbar.classList.toggle('scrolled', scrolled);
    if (topbarEl) topbarEl.style.transform = scrolled ? 'translateY(-100%)' : 'translateY(0)';
  }, { passive: true });

  // Hamburger
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    const spans = hamburger.querySelectorAll('span');
    const isOpen = navLinks.classList.contains('open');
    spans[0].style.transform = isOpen ? 'rotate(45deg) translate(5px, 5px)' : '';
    spans[1].style.opacity   = isOpen ? '0' : '';
    spans[2].style.transform = isOpen ? 'rotate(-45deg) translate(5px, -5px)' : '';
  });

  // Nav links
  navLinks.querySelectorAll('a[data-page]').forEach(a => {
    a.addEventListener('click', e => { e.preventDefault(); navigateTo(a.dataset.page); closeMenu(); });
  });

  // Logo + footer links
  document.querySelectorAll('[data-page]').forEach(el => {
    if (el.closest('#app') || el.closest('#navLinks')) return;
    el.addEventListener('click', e => { e.preventDefault(); navigateTo(el.dataset.page); });
  });

  // Footer sol links
  document.getElementById('siteFooter').querySelectorAll('a[data-page]').forEach(a => {
    a.addEventListener('click', e => { e.preventDefault(); navigateTo(a.dataset.page); });
  });

  document.getElementById('app').style.transition = 'opacity 0.2s ease';

  // Boot
  navigateTo('home');
});