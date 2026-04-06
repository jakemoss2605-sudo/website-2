import React, { useState } from "react";

const baseStyles = {
  page: {
    minHeight: "100vh",
    backgroundColor: "#f7f0e8",
    color: "#3b2416",
    fontFamily: "Georgia, serif",
  },
  header: {
    position: "sticky",
    top: 0,
    zIndex: 10,
    backgroundColor: "#fffaf6",
    borderBottom: "1px solid #dcc7b6",
  },
  headerInner: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "18px 24px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "16px",
    flexWrap: "wrap",
  },
  brandTitle: {
    margin: 0,
    fontSize: "20px",
    fontWeight: 700,
    color: "#4a2e1f",
  },
  brandSub: {
    margin: "4px 0 0 0",
    fontSize: "14px",
    color: "#7b5b47",
  },
  nav: {
    display: "flex",
    gap: "10px",
    flexWrap: "wrap",
  },
  section: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "56px 24px",
  },
  eyebrow: {
    margin: 0,
    fontSize: "12px",
    textTransform: "uppercase",
    letterSpacing: "0.22em",
    color: "#8a6248",
  },
  h1: {
    margin: "16px 0 0 0",
    fontSize: "64px",
    lineHeight: 1,
    letterSpacing: "-0.04em",
    color: "#3d2417",
  },
  h2: {
    margin: "16px 0 0 0",
    fontSize: "42px",
    lineHeight: 1.08,
    letterSpacing: "-0.03em",
    color: "#3d2417",
  },
  h3: {
    margin: 0,
    fontSize: "30px",
    lineHeight: 1.1,
    color: "#3d2417",
  },
  lead: {
    margin: 0,
    fontSize: "20px",
    lineHeight: 1.7,
    color: "#684b39",
  },
  paragraph: {
    margin: "18px 0 0 0",
    fontSize: "18px",
    lineHeight: 1.8,
    color: "#684b39",
  },
  darkParagraph: {
    margin: "18px 0 0 0",
    fontSize: "18px",
    lineHeight: 1.8,
    color: "#f3e5dc",
  },
  buttonRow: {
    display: "flex",
    gap: "14px",
    flexWrap: "wrap",
    marginTop: "28px",
  },
  primaryBtn: {
    border: "none",
    borderRadius: "999px",
    padding: "16px 24px",
    backgroundColor: "#7a4b34",
    color: "#ffffff",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: 600,
  },
  secondaryBtn: {
    borderRadius: "999px",
    padding: "16px 24px",
    backgroundColor: "rgba(255,255,255,0.7)",
    color: "#5a3a28",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: 600,
    border: "1px solid #c9ac95",
  },
  heroGrid: {
    display: "grid",
    gridTemplateColumns: "1.1fr 0.9fr",
    gap: "40px",
    alignItems: "end",
  },
  twoCol: {
    display: "grid",
    gridTemplateColumns: "1.1fr 0.9fr",
    gap: "24px",
    marginTop: "48px",
  },
  darkCard: {
    borderRadius: "32px",
    backgroundColor: "#6b4331",
    padding: "40px",
    boxShadow: "0 20px 80px rgba(61,36,23,0.18)",
  },
  sideStack: {
    display: "grid",
    gap: "20px",
  },
  sideCard: {
    borderRadius: "32px",
    backgroundColor: "#7a4b34",
    color: "#ffffff",
    padding: "32px",
    boxShadow: "0 20px 60px rgba(61,36,23,0.14)",
  },
  softCard: {
    borderRadius: "32px",
    backgroundColor: "#f8f1ea",
    padding: "28px",
    boxShadow: "0 6px 24px rgba(61,36,23,0.06)",
  },
  miniPanel: {
    borderRadius: "24px",
    backgroundColor: "rgba(255,255,255,0.1)",
    padding: "20px",
  },
  miniLabel: {
    margin: 0,
    fontSize: "14px",
    color: "#ead9cf",
  },
  miniValue: {
    margin: "8px 0 0 0",
    fontSize: "24px",
    fontWeight: 600,
    color: "#ffffff",
  },
  aboutGrid: {
    display: "grid",
    gridTemplateColumns: "0.8fr 1.2fr",
    gap: "48px",
    alignItems: "start",
  },
  cards3: {
    display: "grid",
    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
    gap: "24px",
    marginTop: "24px",
  },
  lightCard: {
    borderRadius: "28px",
    backgroundColor: "#fffaf6",
    padding: "28px",
    boxShadow: "0 6px 24px rgba(61,36,23,0.06)",
  },
  serviceHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "end",
    gap: "24px",
    flexWrap: "wrap",
  },
  grid3: {
    display: "grid",
    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
    gap: "24px",
    marginTop: "40px",
  },
  borderedCard: {
    borderRadius: "28px",
    border: "1px solid #ead8ca",
    backgroundColor: "rgba(255,255,255,0.8)",
    padding: "32px",
    boxShadow: "0 6px 24px rgba(61,36,23,0.06)",
  },
  gradientCard: {
    borderRadius: "28px",
    background: "linear-gradient(180deg, #fffaf6 0%, #f4e5d8 100%)",
    padding: "32px",
    boxShadow: "0 6px 24px rgba(61,36,23,0.06)",
  },
  contactGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "32px",
    alignItems: "start",
  },
  contactRow: {
    display: "flex",
    alignItems: "center",
    gap: "14px",
    borderRadius: "16px",
    backgroundColor: "#ffffff",
    padding: "16px",
    boxShadow: "0 6px 24px rgba(61,36,23,0.06)",
    color: "#4a2e1f",
  },
  formCard: {
    borderRadius: "32px",
    border: "1px solid #ead8ca",
    backgroundColor: "#ffffff",
    padding: "32px",
    boxShadow: "0 6px 24px rgba(61,36,23,0.06)",
  },
  label: {
    display: "block",
    marginBottom: "8px",
    fontSize: "14px",
    color: "#5d4030",
    fontWeight: 600,
  },
  input: {
    width: "100%",
    borderRadius: "16px",
    border: "1px solid #e1cbbb",
    padding: "14px 16px",
    fontSize: "16px",
    outline: "none",
    boxSizing: "border-box",
  },
  textarea: {
    width: "100%",
    minHeight: "150px",
    borderRadius: "16px",
    border: "1px solid #e1cbbb",
    padding: "14px 16px",
    fontSize: "16px",
    outline: "none",
    boxSizing: "border-box",
    resize: "vertical",
    fontFamily: "inherit",
  },
  formNote: {
    marginTop: "12px",
    fontSize: "14px",
    lineHeight: 1.6,
    color: "#8a6a57",
  },
};

function navButtonStyle(active) {
  return {
    border: "none",
    borderRadius: "999px",
    padding: "10px 16px",
    cursor: "pointer",
    backgroundColor: active ? "#7a4b34" : "transparent",
    color: active ? "#ffffff" : "#6d4c39",
    fontSize: "14px",
  };
}

function ResponsiveStyle() {
  return (
    <style>{`
      @media (max-width: 900px) {
        .hero-grid, .two-col, .about-grid, .grid-3, .cards-3, .contact-grid {
          grid-template-columns: 1fr !important;
        }
        .site-header-inner {
          flex-direction: column;
          align-items: flex-start;
        }
      }
      @media (max-width: 640px) {
        .hero-title {
          font-size: 46px !important;
        }
        .section-padding {
          padding: 40px 20px !important;
        }
      }
    `}</style>
  );
}

export default function PsychotherapyWebsite() {
  const [page, setPage] = useState("home");

  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "services", label: "Services" },
    { id: "contact", label: "Contact" },
  ];

  function Nav() {
    return (
      <header style={baseStyles.header}>
        <div className="site-header-inner" style={baseStyles.headerInner}>
          <div>
            <p style={baseStyles.brandTitle}>Jake Moss Psychotherapy</p>
            <p style={baseStyles.brandSub}>Online Private Practice</p>
          </div>
          <nav style={baseStyles.nav}>
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setPage(item.id)}
                style={navButtonStyle(page === item.id)}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      </header>
    );
  }

  function Home() {
    return (
      <div className="section-padding" style={baseStyles.section}>
        <div className="hero-grid" style={baseStyles.heroGrid}>
          <div>
            <p style={baseStyles.eyebrow}>Online psychotherapy</p>
            <h1 className="hero-title" style={baseStyles.h1}>A calm, modern space to talk, think, and make sense of what has been difficult.</h1>
          </div>
          <div>
            <p style={baseStyles.lead}>
              I offer online therapy for adults dealing with anxiety, OCD, low mood, relationship struggles, and self-worth difficulties. The work is shaped around you, because no two people need exactly the same thing.
            </p>
            <div style={baseStyles.buttonRow}>
              <button type="button" onClick={() => setPage("contact")} style={baseStyles.primaryBtn}>Book a Consultation</button>
              <button type="button" onClick={() => setPage("about")} style={baseStyles.secondaryBtn}>Learn More</button>
            </div>
          </div>
        </div>

        <div className="two-col" style={baseStyles.twoCol}>
          <div style={baseStyles.darkCard}>
            <p style={baseStyles.eyebrow}>What therapy is</p>
            <h2 style={{ ...baseStyles.h2, color: "#fff7f1" }}>A place to slow down and make sense of what has been hard.</h2>
            <p style={baseStyles.darkParagraph}>
              Therapy is a space to talk openly about what is going on in your life. It can help you feel more understood, notice patterns that keep repeating, and find a different way forward. Sometimes people come because life feels too much. Sometimes they come because they feel stuck and do not know why. Both are welcome.
            </p>
          </div>

          <div style={baseStyles.sideStack}>
            <div style={baseStyles.sideCard}>
              <p style={baseStyles.eyebrow}>At a glance</p>
              <div style={{ marginTop: 24, display: "grid", gap: 16 }}>
                <div style={baseStyles.miniPanel}>
                  <p style={baseStyles.miniLabel}>Format</p>
                  <p style={baseStyles.miniValue}>Online only</p>
                </div>
                <div style={baseStyles.miniPanel}>
                  <p style={baseStyles.miniLabel}>Session length</p>
                  <p style={baseStyles.miniValue}>50 minutes</p>
                </div>
                <div style={baseStyles.miniPanel}>
                  <p style={baseStyles.miniLabel}>Approach</p>
                  <p style={baseStyles.miniValue}>Tailored to the person</p>
                </div>
              </div>
            </div>

            <div style={baseStyles.softCard}>
              <p style={baseStyles.eyebrow}>How I work</p>
              <p style={{ ...baseStyles.paragraph, marginTop: 16 }}>
                I do not believe everyone should be treated in exactly the same way. Some people need more space to reflect. Some need more structure. Some need both. I draw from different ways of working so therapy can feel right for the person sitting in front of me.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  function About() {
    return (
      <div className="section-padding" style={baseStyles.section}>
        <div className="about-grid" style={baseStyles.aboutGrid}>
          <div>
            <p style={baseStyles.eyebrow}>About</p>
            <h2 style={baseStyles.h2}>About me and my journey</h2>
          </div>
          <div>
            <p style={{ ...baseStyles.paragraph, marginTop: 0 }}>
              I came to psychotherapy through both personal experience and a deep interest in understanding how people suffer, cope, and change. My own experiences have shaped the way I think about therapy: not as something cold or distant, but as a real human meeting where difficult things can be spoken about and understood.
            </p>
            <p style={baseStyles.paragraph}>
              I have lived experience of OCD, and that has given me a special interest in this area of clinical work. I understand how exhausting intrusive thoughts, doubt, fear, and mental rituals can be, and how isolating it can feel when your mind will not let you rest.
            </p>
            <p style={baseStyles.paragraph}>
              Alongside this, my training has helped me develop a way of working that is thoughtful, flexible, and grounded in relationship. I aim to offer a space where people can feel safe enough to be honest, curious about their inner world, and less alone with what they are carrying.
            </p>
          </div>
        </div>

        <div className="cards-3" style={baseStyles.cards3}>
          <div style={baseStyles.lightCard}>
            <p style={baseStyles.eyebrow}>Special interest</p>
            <h3 style={{ ...baseStyles.h3, marginTop: 16 }}>OCD</h3>
            <p style={{ ...baseStyles.paragraph, marginTop: 14 }}>
              Particular interest in intrusive thoughts, compulsions, shame, doubt, and the deeper emotional experience around OCD.
            </p>
          </div>
          <div style={baseStyles.lightCard}>
            <p style={baseStyles.eyebrow}>Style</p>
            <h3 style={{ ...baseStyles.h3, marginTop: 16 }}>Warm and thoughtful</h3>
            <p style={{ ...baseStyles.paragraph, marginTop: 14 }}>
              A calm, collaborative approach that makes room for both reflection and change.
            </p>
          </div>
          <div style={baseStyles.lightCard}>
            <p style={baseStyles.eyebrow}>Format</p>
            <h3 style={{ ...baseStyles.h3, marginTop: 16 }}>Online therapy</h3>
            <p style={{ ...baseStyles.paragraph, marginTop: 14 }}>
              Consistent, private online sessions for adults looking for support wherever they are based.
            </p>
          </div>
        </div>
      </div>
    );
  }

  function Services() {
    return (
      <div className="section-padding" style={baseStyles.section}>
        <div style={baseStyles.serviceHeader}>
          <div>
            <p style={baseStyles.eyebrow}>Services</p>
            <h2 style={baseStyles.h2}>Areas of focus</h2>
          </div>
          <p style={{ ...baseStyles.lead, fontSize: 18, maxWidth: 520 }}>
            A mix of reflection, emotional understanding, and practical support, shaped around the person rather than a one-size-fits-all method.
          </p>
        </div>

        <div className="grid-3" style={baseStyles.grid3}>
          <div style={baseStyles.borderedCard}>
            <h3 style={{ ...baseStyles.h3, fontSize: 32 }}>What therapy can be</h3>
            <p style={baseStyles.paragraph}>
              Therapy is a space to slow down and talk honestly about what has been hard. Over time, it can help you notice patterns, understand yourself more clearly, and find a different way forward.
            </p>
          </div>
          <div style={baseStyles.borderedCard}>
            <h3 style={{ ...baseStyles.h3, fontSize: 32 }}>Shaped around you</h3>
            <p style={baseStyles.paragraph}>
              No two people are the same. I draw from different ways of working so the therapy fits your needs, your pace, and what feels most useful for you.
            </p>
          </div>
          <div style={baseStyles.borderedCard}>
            <h3 style={{ ...baseStyles.h3, fontSize: 32 }}>Online for now</h3>
            <p style={baseStyles.paragraph}>
              At the moment, I offer therapy online only. This can still feel personal, steady, and deeply supportive.
            </p>
          </div>
        </div>

        <div style={{ marginTop: 64 }}>
          <div style={baseStyles.serviceHeader}>
            <div>
              <p style={baseStyles.eyebrow}>Who I work with</p>
              <h2 style={baseStyles.h2}>Support shaped around real difficulties</h2>
            </div>
            <p style={{ ...baseStyles.lead, fontSize: 18, maxWidth: 520 }}>
              Support for people who want therapy that feels thoughtful, personal, and responsive to what they are actually living through.
            </p>
          </div>

          <div className="grid-3" style={baseStyles.grid3}>
            <div style={baseStyles.gradientCard}>
              <h3 style={{ ...baseStyles.h3, fontSize: 32 }}>Anxiety and overthinking</h3>
              <p style={baseStyles.paragraph}>
                For people who feel stuck in worry, self-doubt, panic, or loops of thought that are hard to switch off.
              </p>
            </div>
            <div style={baseStyles.gradientCard}>
              <h3 style={{ ...baseStyles.h3, fontSize: 32 }}>OCD</h3>
              <p style={baseStyles.paragraph}>
                I have a particular interest in working with OCD, including intrusive thoughts, compulsive patterns, shame, doubt, and the exhaustion that can come from living in a constant state of mental checking.
              </p>
            </div>
            <div style={baseStyles.gradientCard}>
              <h3 style={{ ...baseStyles.h3, fontSize: 32 }}>Relationships and self-worth</h3>
              <p style={baseStyles.paragraph}>
                For people who want to better understand their relationships, build steadier self-esteem, and make sense of repeating patterns.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  function Contact() {
    return (
      <div className="section-padding" style={baseStyles.section}>
        <div className="contact-grid" style={baseStyles.contactGrid}>
          <div>
            <p style={baseStyles.eyebrow}>Contact</p>
            <h2 style={baseStyles.h2}>Get in touch</h2>
            <p style={baseStyles.paragraph}>
              If you would like to enquire about therapy, ask a question, or arrange an initial consultation, you are welcome to get in touch by email.
            </p>
            <div style={{ display: "grid", gap: 16, marginTop: 32 }}>
              <div style={baseStyles.contactRow}>
                <span style={{ color: "#8a5439" }}>✉</span>
                <span>jmosstherapy@gmail.com</span>
              </div>
              <div style={baseStyles.contactRow}>
                <span style={{ color: "#8a5439" }}>◷</span>
                <span>Weekday daytime and evening online appointments</span>
              </div>
            </div>
          </div>

          <div style={baseStyles.formCard}>
            <div style={{ display: "grid", gap: 20 }}>
              <div>
                <label style={baseStyles.label}>Name</label>
                <input type="text" style={baseStyles.input} placeholder="Your name" />
              </div>
              <div>
                <label style={baseStyles.label}>Email</label>
                <input type="email" style={baseStyles.input} placeholder="Your email address" />
              </div>
              <div>
                <label style={baseStyles.label}>Message</label>
                <textarea style={baseStyles.textarea} placeholder="How can I help?" />
              </div>
              <button type="button" style={{ ...baseStyles.primaryBtn, width: "100%", padding: "18px 24px" }}>
                Send Enquiry
              </button>
              <p style={baseStyles.formNote}>
                This form can later be connected to your email or your preferred website form service when the site is published.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={baseStyles.page}>
      <ResponsiveStyle />
      <Nav />
      {page === "home" ? <Home /> : null}
      {page === "about" ? <About /> : null}
      {page === "services" ? <Services /> : null}
      {page === "contact" ? <Contact /> : null}
    </div>
  );
}
