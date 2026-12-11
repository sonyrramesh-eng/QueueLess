import React from "react";
import "./Home.css";

function Icon({ name, size = 24 }) {
  const paths = {
    heart: <><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/><path d="M3 12h5l2-4 3 8 2-4h6"/></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M16 3v4M8 3v4M3 10h18M8 15h3m3 0h3"/></>,
    clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
    shield: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/></>,
    users: <><circle cx="9" cy="7" r="4"/><path d="M2 21v-3a7 7 0 0 1 14 0v3M17 3a4 4 0 0 1 0 8M22 21v-3a7 7 0 0 0-4-6"/></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/></>,
    hospital: <><rect x="4" y="3" width="16" height="19" rx="2"/><path d="M12 6v6M9 9h6M8 22v-6h8v6"/></>,
    arrow: <><path d="M4 12h16m-6-6 6 6-6 6"/></>,
    check: <path d="m5 12 4 4L19 6"/>,
    menu: <path d="M3 6h18M3 12h18M3 18h18"/>,
    activity: <path d="M2 12h5l3-8 4 16 3-8h5"/>,
    phone: <><rect x="6" y="2" width="12" height="20" rx="3"/><path d="M10 18h4"/></>,
    ticket: <><path d="M3 5h18v5a2 2 0 0 0 0 4v5H3v-5a2 2 0 0 0 0-4Z"/><path d="M14 5v3m0 3v2m0 3v3"/></>
  };

  return (
    <svg width={size} height={size} viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="1.7"
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden="true">
      {paths[name] || paths.heart}
    </svg>
  );
}

function HealthcareIllustration() {
  return (
    <svg viewBox="0 0 600 500" className="qp-illustration"
      role="img" aria-label="Illustration of a healthcare professional">
      <defs>
        <linearGradient id="qp-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#c9ece6"/>
          <stop offset="100%" stopColor="#eaf8f5"/>
        </linearGradient>
        <linearGradient id="qp-coat" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff"/>
          <stop offset="100%" stopColor="#dcebe9"/>
        </linearGradient>
      </defs>

      <circle cx="310" cy="250" r="205" fill="url(#qp-bg)"/>
      <circle cx="310" cy="250" r="230" fill="none"
        stroke="#d2e8e5" strokeDasharray="5 10"/>

      <g fill="#ffffff" opacity=".8">
        <rect x="90" y="110" width="95" height="125" rx="15"/>
        <rect x="420" y="160" width="100" height="130" rx="15"/>
      </g>

      <g fill="#a9d8d2">
        <rect x="110" y="132" width="55" height="8" rx="4"/>
        <rect x="110" y="151" width="40" height="8" rx="4"/>
        <rect x="110" y="174" width="55" height="8" rx="4"/>
        <rect x="442" y="180" width="55" height="8" rx="4"/>
        <rect x="442" y="199" width="40" height="8" rx="4"/>
      </g>

      <ellipse cx="310" cy="461" rx="190" ry="19" fill="#badbd5"/>

      <path d="M207 450 218 310Q230 264 274 251L345 251Q400 265 412 312L438 450Z"
        fill="url(#qp-coat)" stroke="#c4dbd8" strokeWidth="2"/>

      <path d="M274 254 310 289 345 254 365 450H250Z"
        fill="#168c8d"/>

      <rect x="283" y="207" width="54" height="62" rx="19" fill="#dba480"/>

      <path d="M241 166Q230 85 310 81Q392 82 383 175L360 214H257Z"
        fill="#203b49"/>

      <ellipse cx="310" cy="168" rx="61" ry="77" fill="#eab99b"/>
      <ellipse cx="249" cy="177" rx="10" ry="17" fill="#eab99b"/>
      <ellipse cx="371" cy="177" rx="10" ry="17" fill="#eab99b"/>

      <path d="M247 145Q243 77 310 79Q383 82 375 151Q333 142 304 113Q280 144 247 145Z"
        fill="#203b49"/>

      <path d="M275 158q10-6 20 0M326 158q10-6 20 0"
        fill="none" stroke="#203b49" strokeWidth="3" strokeLinecap="round"/>
      <circle cx="285" cy="170" r="4" fill="#203b49"/>
      <circle cx="336" cy="170" r="4" fill="#203b49"/>
      <path d="M296 204q14 12 28 0" fill="none"
        stroke="#a76152" strokeWidth="3" strokeLinecap="round"/>

      <path d="M274 254 310 289 266 330 242 274Z"
        fill="#ffffff" stroke="#c4dbd8"/>
      <path d="M345 254 310 289 354 330 378 274Z"
        fill="#ffffff" stroke="#c4dbd8"/>

      <path d="M271 274v55q0 38 30 38t30-38v-55"
        fill="none" stroke="#284f5c" strokeWidth="6" strokeLinecap="round"/>
      <path d="M331 330q28 8 28 37v15" fill="none"
        stroke="#284f5c" strokeWidth="5"/>
      <circle cx="359" cy="386" r="12" fill="#284f5c"/>
      <circle cx="359" cy="386" r="6" fill="#b5d9d5"/>

      <rect x="366" y="319" width="34" height="43" rx="5"
        fill="#ffffff" stroke="#a8c9c5"/>
      <path d="M383 328v15m-7-7h14" stroke="#168c8d" strokeWidth="4"/>

      <rect x="90" y="300" width="112" height="85" rx="16"
        fill="#ffffff" stroke="#c9e3de"/>
      <path d="M105 345h20l10-20 15 37 12-17h24"
        fill="none" stroke="#087f8c" strokeWidth="4"
        strokeLinecap="round" strokeLinejoin="round"/>

      <circle cx="460" cy="104" r="35" fill="#087f8c"/>
      <path d="M460 88v32m-16-16h32" stroke="#ffffff"
        strokeWidth="8" strokeLinecap="round"/>

      <g fill="#8dc9c0">
        <circle cx="108" cy="260" r="6"/>
        <circle cx="490" cy="330" r="7"/>
        <circle cx="184" cy="67" r="5"/>
      </g>
    </svg>
  );
}

const services = [
  {
    icon: "ticket",
    title: "Digital Token Booking",
    description: "Book a consultation token online and plan your hospital visit without unnecessary waiting."
  },
  {
    icon: "clock",
    title: "Live Queue Tracking",
    description: "Monitor your queue position and estimated waiting time from your personal dashboard."
  },
  {
    icon: "calendar",
    title: "Appointment Management",
    description: "Access your appointment information and previous hospital visits in one place."
  },
  {
    icon: "hospital",
    title: "Hospital Departments",
    description: "Choose the appropriate department for your consultation and healthcare needs."
  },
  {
    icon: "bell",
    title: "Patient Notifications",
    description: "Access important notifications and stay informed about your hospital visit."
  },
  {
    icon: "shield",
    title: "Dedicated Patient Portal",
    description: "Manage your bookings and account through your personal authenticated portal."
  }
];

const steps = [
  {
    number: "01",
    icon: "users",
    title: "Create your account",
    description: "Register on QueueLess or sign in to your existing patient account."
  },
  {
    number: "02",
    icon: "calendar",
    title: "Book a consultation",
    description: "Choose your department and reserve your hospital token."
  },
  {
    number: "03",
    icon: "phone",
    title: "Track your turn",
    description: "Check your queue status and prepare for your consultation."
  }
];

export default function Home({
  onLogin,
  onRegister,
  onAdminLogin
}) {
  const [menuOpen, setMenuOpen] = React.useState(false);

  return (
    <div className="qp-home">

      <div className="qp-topbar">
        <span><Icon name="heart" size={15}/> Healthcare made convenient</span>
        <span>Smart Hospital Management System</span>
      </div>

      <header className="qp-header">
        <a href="#home" className="qp-brand">
          <span className="qp-logo"><Icon name="heart" size={27}/></span>
          <span>
            Queue<span>Less</span>
            <small>SMART HEALTHCARE</small>
          </span>
        </a>

        <nav className={menuOpen ? "qp-nav qp-open" : "qp-nav"}>
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
          <a href="#process" onClick={() => setMenuOpen(false)}>How it works</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About us</a>
        </nav>

        <div className="qp-header-actions">
          <button className="qp-text-btn" onClick={onLogin}>Sign in</button>
          <button className="qp-btn" onClick={onRegister}>
            Get started <Icon name="arrow" size={17}/>
          </button>
          <button className="qp-menu-btn"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}>
            <Icon name="menu"/>
          </button>
        </div>
      </header>

      <main>

        <section className="qp-hero" id="home">
          <div className="qp-hero-copy">

            <div className="qp-eyebrow">
              <span className="qp-dot"/>
              THE SMARTER WAY TO ACCESS HEALTHCARE
            </div>

            <h1>
              Your health.<br/>
              Your time.<br/>
              <em>Our priority.</em>
            </h1>

            <p>
              A better hospital experience begins with less waiting.
              Book your consultation, monitor your queue and manage
              your hospital visits with QueueLess.
            </p>

            <div className="qp-hero-actions">
              <button className="qp-btn qp-large" onClick={onRegister}>
                Book a consultation <Icon name="arrow" size={19}/>
              </button>

              <button className="qp-outline qp-large" onClick={onLogin}>
                Patient portal
              </button>
            </div>

            <div className="qp-trust">
              <span><Icon name="check" size={17}/> Easy online booking</span>
              <span><Icon name="check" size={17}/> Real-time queue updates</span>
            </div>
          </div>

          <div className="qp-hero-art">
            <HealthcareIllustration/>

            <div className="qp-floating qp-float-one">
              <div className="qp-float-icon"><Icon name="calendar"/></div>
              <div>
                <strong>Online appointments</strong>
                <small>Plan your hospital visit</small>
              </div>
            </div>

            <div className="qp-floating qp-float-two">
              <div className="qp-float-icon"><Icon name="activity"/></div>
              <div>
                <strong>Live queue tracking</strong>
                <small>Stay informed on your turn</small>
              </div>
            </div>
          </div>
        </section>

        <section className="qp-benefit-strip">
          {[
            ["calendar", "Digital first", "Convenient online booking"],
            ["clock", "Less waiting", "Better time management"],
            ["heart", "Patient focused", "Simplified hospital visits"],
            ["hospital", "Connected care", "Centralized management"]
          ].map(([icon, title, description]) => (
            <div className="qp-benefit" key={title}>
              <Icon name={icon} size={30}/>
              <div>
                <strong>{title}</strong>
                <small>{description}</small>
              </div>
            </div>
          ))}
        </section>

        <section className="qp-section" id="services">
          <div className="qp-section-heading">
            <span className="qp-kicker">OUR SERVICES</span>
            <h2>Designed around your needs.</h2>
            <p>
              Everything you need for a more convenient
              and organized hospital experience.
            </p>
          </div>

          <div className="qp-services">
            {services.map(service => (
              <article className="qp-service" key={service.title}>
                <div className="qp-service-icon">
                  <Icon name={service.icon} size={27}/>
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <button className="qp-service-link" onClick={onLogin}>
                  Explore service <Icon name="arrow" size={17}/>
                </button>
              </article>
            ))}
          </div>
        </section>

        <section className="qp-section qp-process" id="process">
          <div className="qp-section-heading">
            <span className="qp-kicker">HOW IT WORKS</span>
            <h2>Three steps. One better experience.</h2>
            <p>Your next hospital visit can be simpler.</p>
          </div>

          <div className="qp-steps">
            {steps.map(step => (
              <article className="qp-step" key={step.number}>
                <span className="qp-step-number">{step.number}</span>
                <div className="qp-step-icon">
                  <Icon name={step.icon} size={32}/>
                </div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>

          <button className="qp-btn" onClick={onRegister}>
            Get started now <Icon name="arrow" size={18}/>
          </button>
        </section>

        <section className="qp-section qp-about" id="about">
          <div className="qp-about-art">
            <div className="qp-about-symbol">
              <Icon name="hospital" size={95}/>
            </div>
            <h3>Technology for better care.</h3>
            <p>Connecting patients and hospitals.</p>
          </div>

          <div className="qp-about-copy">
            <span className="qp-kicker">ABOUT QUEUELESS</span>
            <h2>Making healthcare more accessible.</h2>
            <p>
              QueueLess is a digital hospital queue management
              platform built to simplify the way patients access
              hospital services.
            </p>
            <p>
              By connecting patient bookings, queue monitoring
              and hospital administration, QueueLess helps
              organize the hospital experience.
            </p>

            <div className="qp-check-list">
              <span><Icon name="check"/> Convenient digital access</span>
              <span><Icon name="check"/> Organized patient management</span>
              <span><Icon name="check"/> Centralized hospital operations</span>
            </div>

            <button className="qp-btn" onClick={onRegister}>
              Join QueueLess <Icon name="arrow" size={18}/>
            </button>
          </div>
        </section>

        <section className="qp-admin">
          <div className="qp-admin-icon">
            <Icon name="hospital" size={55}/>
          </div>

          <div>
            <span className="qp-admin-label">FOR HEALTHCARE PROFESSIONALS</span>
            <h2>Smarter hospital administration.</h2>
            <p>
              Manage doctors, patient queues and hospital
              operations from your dedicated administration portal.
            </p>
          </div>

          <button className="qp-white-btn" onClick={onAdminLogin}>
            Hospital admin portal <Icon name="arrow" size={18}/>
          </button>
        </section>

        <section className="qp-final-cta">
          <span className="qp-kicker">YOUR HEALTH COMES FIRST</span>
          <h2>Spend less time waiting.<br/>Focus more on your health.</h2>
          <p>Start your smarter healthcare journey with QueueLess.</p>
          <button className="qp-btn qp-large" onClick={onRegister}>
            Create your account <Icon name="arrow" size={19}/>
          </button>
        </section>

      </main>

      <footer className="qp-footer">
        <div className="qp-footer-grid">
          <div>
            <a className="qp-brand" href="#home">
              <span className="qp-logo"><Icon name="heart" size={25}/></span>
              <span>Queue<span>Less</span></span>
            </a>
            <p>
              Smart hospital queue management.<br/>
              Better experiences for patients and hospitals.
            </p>
          </div>

          <div>
            <h4>Platform</h4>
            <a href="#home">Home</a>
            <a href="#services">Our services</a>
            <a href="#process">How it works</a>
            <a href="#about">About QueueLess</a>
          </div>

          <div>
            <h4>Patient access</h4>
            <button onClick={onLogin}>Patient login</button>
            <button onClick={onRegister}>Create account</button>
            <button onClick={onLogin}>Book a token</button>
          </div>

          <div>
            <h4>Hospital access</h4>
            <button onClick={onAdminLogin}>Admin login</button>
            <button onClick={onAdminLogin}>Hospital management</button>
          </div>
        </div>

        <div className="qp-footer-bottom">
          <span>Copyright {new Date().getFullYear()} QueueLess.</span>
          <span>Smart Hospital Management System</span>
        </div>
      </footer>

    </div>
  );
}
