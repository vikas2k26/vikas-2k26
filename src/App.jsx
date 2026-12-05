
import React, { useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Code2,
  Cpu,
  Lightbulb,
  Menu,
  Mic2,
  Sparkles,
  Users,
  X,
} from "lucide-react";

// ==========================================
// GOOGLE APPS SCRIPT + PAYMENT QR
// ==========================================

const SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbwsKEZY2bUfb8LWFeA_4Gr53M4rHrnjtrtVmd2pY8R_UArsJIxzY0JGjwjIo85vTXzI/exec";

const QR_IMAGE_URL = `${import.meta.env.BASE_URL}PAYMENTS-QR.jpeg`;

// ==========================================
// VIKAS 2K26 — OFFICIAL EVENT DETAILS
// ==========================================

const events = [
  {
    id: "maya-vyuha",
    name: "Maya Vyuha",
    category: "Technical",
    number: "01",
    icon: Cpu,
    color: "cyan",
    type: "Paper Expo",
    fee: 150,
    registrationType: "individual",
    description:
      "Present your research, innovative concepts and technical knowledge through paper presentations.",
    rules: [
      "Present original research and ideas.",
      "Prepare your presentation in advance.",
      "Explain your topic clearly.",
      "Follow the coordinators' instructions.",
      "Maintain the allotted presentation time.",
    ],
    expectations:
      "Explore new ideas, communicate technical knowledge and showcase creativity through research.",
  },
  {
    id: "maya-srishti",
    name: "Maya Srishti",
    category: "Technical",
    number: "02",
    icon: Lightbulb,
    color: "green",
    type: "Prototype Expo",
    fee: 200,
    registrationType: "team",
    teamLimit: 3,
    description:
      "Showcase innovative models, creative ideas and working prototypes. Bring your imagination to life.",
    rules: [
      "Present your own innovative prototype or model.",
      "Explain the concept and purpose clearly.",
      "Demonstrate how your prototype works.",
      "Maximum 3 members per team, including the team leader.",
      "Follow the coordinators' instructions.",
    ],
    expectations:
      "Discover creative inventions, innovative models, practical solutions and technological ideas. Showcase your creativity and engineering skills.",
  },
  {
    id: "karma-kriti",
    name: "Karma Kriti",
    category: "Technical",
    number: "03",
    icon: Code2,
    color: "gold",
    type: "Spatial Computing & AI Design",
    fee: 150,
    registrationType: "individual",
    description:
      "Turn creative business ideas into futuristic and immersive design experiences using Spatial Computing and AI Design.",
    rules: [
      "Develop an original and creative business idea.",
      "Explore spatial computing and AI design concepts.",
      "Present your design clearly.",
      "Explain the purpose and application of your idea.",
      "Follow the coordinators' instructions.",
    ],
    expectations:
      "Explore futuristic technologies, AI-powered designs and innovative solutions for real-world business ideas.",
  },
  {
    id: "medha-ai",
    name: "Medha AI",
    category: "Non-Technical",
    number: "01",
    icon: Sparkles,
    color: "cyan",
    type: "Technical Quiz",
    fee: 100,
    registrationType: "individual",
    description:
      "Test your knowledge, logical thinking and awareness of artificial intelligence and emerging technologies.",
    rules: [
      "Participate in the quiz rounds as instructed.",
      "Listen carefully to each question.",
      "Answer within the allotted time.",
      "Maintain fair play throughout the event.",
      "Follow the coordinators' instructions.",
    ],
    expectations:
      "Explore technology questions, AI challenges, logical reasoning and exciting knowledge-based activities.",
  },
  {
    id: "vakchaturya",
    name: "Vakchaturya",
    category: "Non-Technical",
    number: "02",
    icon: Mic2,
    color: "green",
    type: "Science & Mythology",
    fee: 100,
    registrationType: "individual",
    description:
      "Explore the fascinating connection between ancient mythology and modern science through knowledge and discussion.",
    rules: [
      "Explore topics related to science and mythology.",
      "Present your ideas with clarity.",
      "Support scientific explanations with reliable information.",
      "Respect different perspectives and beliefs.",
      "Follow the coordinators' instructions.",
    ],
    expectations:
      "Discover connections between ancient knowledge, mythology, scientific discoveries and modern technological thinking.",
  },
  {
    id: "samedha",
    name: "Samedha",
    category: "Non-Technical",
    number: "03",
    icon: Users,
    color: "gold",
    type: "Group Problem Solving",
    fee: 100,
    registrationType: "individual",
    description:
      "Exchange ideas, discuss challenges and develop creative and effective solutions through problem-solving activities.",
    rules: [
      "Actively participate in group discussions.",
      "Listen to and respect everyone's ideas.",
      "Identify possible solutions.",
      "Communicate your ideas clearly.",
      "Follow the coordinators' instructions.",
    ],
    expectations:
      "Experience interactive discussions, brainstorming, teamwork and collaborative problem-solving that develops leadership and critical thinking.",
  },
  {
    id: "guest-lecture",
    name: "Guest Lecture",
    category: "Special Sessions",
    number: "01",
    icon: Mic2,
    color: "violet",
    type: "Industry Guest Session",
    fee: null,
    registrationType: "individual",
    description:
      "Gain insights from industry guest Raghuvamsi Deepthimahanthi through an informative guest lecture followed by an interactive session.",
    rules: [],
    expectations:
      "Learn from industry experience, gain insights and interact with the guest.",
  },
  {
    id: "prompt-engineering",
    name: "Prompt Engineering Workshop",
    category: "Special Sessions",
    number: "02",
    icon: Sparkles,
    color: "pink",
    type: "Hands-on Workshop",
    fee: 150,
    registrationType: "individual",
    description:
      "Explore prompt engineering and learn how to communicate effectively with AI tools.",
    rules: [],
    expectations:
      "Learn practical prompt-writing techniques and explore effective ways to work with AI tools.",
  },
];

const initialForm = {
  fullName: "",
  email: "",
  phone: "",
  college: "",
  department: "",
  year: "",
  member2: "",
  member3: "",
  transactionId: "",
};

function App() {
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [form, setForm] = useState(initialForm);
  const [menuOpen, setMenuOpen] = useState(false);
  const [message, setMessage] = useState(null);
  const [screenshot, setScreenshot] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const technical = events.filter(
    (event) => event.category === "Technical"
  );

  const nonTechnical = events.filter(
    (event) => event.category === "Non-Technical"
  );

  const specialSessions = events.filter(
    (event) => event.category === "Special Sessions"
  );

  const chooseEvent = (event) => {
    if (event.fee === null) return;

    setSelectedEvent(event);
    setForm(initialForm);
    setScreenshot(null);
    setMessage(null);

    setTimeout(() => {
      document
        .getElementById("registration")
        ?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const update = (field, value) => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  };

  // ==========================================
  // SCREENSHOT VALIDATION
  // ==========================================

  const handleScreenshot = (e) => {
    const file = e.target.files?.[0];

    if (!file) {
      setScreenshot(null);
      return;
    }

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      setScreenshot(null);
      e.target.value = "";
      setMessage({
        type: "error",
        text: "Please upload a JPG, PNG or WEBP image.",
      });
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setScreenshot(null);
      e.target.value = "";
      setMessage({
        type: "error",
        text: "Screenshot size must be less than 5 MB.",
      });
      return;
    }

    setScreenshot(file);
    setMessage(null);
  };

  // ==========================================
  // JSONP REGISTRATION STATUS CHECK
  // ==========================================

  const checkRegistrationStatus = (requestId) => {
    return new Promise((resolve, reject) => {
      const callbackName =
        "__vikasCallback_" +
        Date.now() +
        "_" +
        Math.random().toString(36).slice(2);

      const script = document.createElement("script");

      let finished = false;

      const cleanup = () => {
        if (finished) return;
        finished = true;

        clearTimeout(timeout);
        delete window[callbackName];
        script.remove();
      };

      const timeout = setTimeout(() => {
        cleanup();
        reject(new Error("Status check timed out."));
      }, 10000);

      window[callbackName] = (result) => {
        cleanup();
        resolve(result);
      };

      const url = new URL(SCRIPT_URL);
      url.searchParams.set("requestId", requestId);
      url.searchParams.set("callback", callbackName);
      url.searchParams.set("_", Date.now());

      script.src = url.toString();

      script.onerror = () => {
        cleanup();
        reject(
          new Error("Unable to connect to the registration server.")
        );
      };

      document.body.appendChild(script);
    });
  };

  // ==========================================
  // REGISTRATION SUBMISSION
  // ==========================================

  const submitRegistration = async (e) => {
    e.preventDefault();

    if (!selectedEvent || submitting) return;

    if (!screenshot) {
      setMessage({
        type: "error",
        text: "Please upload your payment screenshot.",
      });
      return;
    }

    if (!form.transactionId.trim()) {
      setMessage({
        type: "error",
        text: "Please enter your UPI transaction ID / UTR.",
      });
      return;
    }

    setSubmitting(true);

    setMessage({
      type: "info",
      text: "Submitting your registration. Please wait...",
    });

    try {
      const screenshotBase64 = await new Promise(
        (resolve, reject) => {
          const reader = new FileReader();

          reader.onload = () => {
            const result = reader.result;

            if (typeof result !== "string") {
              reject(new Error("Could not read screenshot."));
              return;
            }

            resolve(result);
          };

          reader.onerror = () => {
            reject(new Error("Unable to read the screenshot."));
          };

          reader.readAsDataURL(screenshot);
        }
      );

      const requestId =
        "vikas_" +
        Date.now() +
        "_" +
        Math.random().toString(36).slice(2, 10);

      const payload = {
        requestId,
        eventName: selectedEvent.name,
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        college: form.college.trim(),
        department: form.department.trim(),
        year: form.year,
        member2: form.member2.trim(),
        member3: form.member3.trim(),
        transactionId: form.transactionId.trim(),
        screenshotBase64,
        mimeType: screenshot.type,
      };

      // Send registration to Google Apps Script.
      await fetch(SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "text/plain;charset=utf-8",
        },
        body: JSON.stringify(payload),
      });

      // Check backend status until success or failure.
      let result = null;

      for (let attempt = 0; attempt < 30; attempt++) {
        result = await checkRegistrationStatus(requestId);

        if (result.status === "SUCCESS") {
          break;
        }

        if (result.status === "FAILED") {
          throw new Error(
            result.message || "Registration failed."
          );
        }

        await new Promise((resolve) =>
          setTimeout(resolve, 1500)
        );
      }

      if (!result || result.status !== "SUCCESS") {
        throw new Error(
          "Registration is taking longer than expected. Please do not submit again yet. Contact the VIKAS 2K26 coordinators to check your registration."
        );
      }

      setMessage({
        type: "success",
        text:
          "Registered Successfully! Your details and payment screenshot have been submitted. Payment verification is pending with the VIKAS 2K26 team.",
      });

      setForm(initialForm);
      setScreenshot(null);

      const fileInput = document.getElementById(
        "payment-screenshot"
      );

      if (fileInput) {
        fileInput.value = "";
      }

    } catch (error) {
      console.error("Registration error:", error);

      setMessage({
        type: "error",
        text:
          error.message ||
          "Unable to complete registration. Please contact the VIKAS 2K26 team before trying again.",
      });

    } finally {
      setSubmitting(false);
    }
  };

  const EventSection = ({ title, items, className = "" }) => (
    <>
      <div className={`category-heading ${className}`}>
        <span className="category-line" />
        {title}
        <span className="count">
          {String(items.length).padStart(2, "0")} EVENTS
        </span>
      </div>

      <div className="event-grid">
        {items.map((event) => (
          <EventCard
            key={event.id}
            event={event}
            onSelect={chooseEvent}
          />
        ))}
      </div>
    </>
  );

  return (
    <div className="site-shell">
      {/* NAVIGATION */}

      <header className="topbar">
        <a className="brand" href="#home" aria-label="VIKAS 2K26 home">
          <span className="brand-mark">V</span>
          <span>
            VIKAS <b>2K26</b>
          </span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#events" onClick={() => setMenuOpen(false)}>Events</a>
          <a
            className="nav-cta"
            href="#events"
            onClick={() => setMenuOpen(false)}
          >
            Register now <ArrowRight size={15} />
          </a>
        </nav>
      </header>

      <main>
        {/* HERO */}

        <section className="hero" id="home">
          <div className="hero-glow glow-one" />
          <div className="hero-glow glow-two" />

          <div className="hero-content">
            <div className="eyebrow">
              <span className="live-dot" />
              AN ANNUAL EVENT UNDER IIC
            </div>

            <h1>
              VIKAS <span className="blue">2K</span>
              <span className="yellow">26</span>
            </h1>

            <p className="hero-tagline">
              Think big. Create boldly. Make it happen.
            </p>

            <p className="hero-copy">
              Two days of ideas, innovation, talent and unforgettable
              experiences. Find your event and be part of VIKAS 2K26.
            </p>

            <div className="hero-actions">
              <a className="button button-primary" href="#events">
                Explore events <ArrowRight size={17} />
              </a>
              <a className="button button-ghost" href="#about">
                Discover VIKAS
              </a>
            </div>

            <div className="hero-meta">
              <div>
                <CalendarDays size={19} />
                <span>
                  <b>14 & 15 December 2026</b>
                  <small>Monday & Tuesday</small>
                </span>
              </div>

              <div>
                <Users size={19} />
                <span>
                  <b>Sree Rama Engineering College</b>
                  <small>
                    Organized by Institution's Innovation Council
                  </small>
                </span>
              </div>
            </div>
          </div>

          <div className="hero-art" aria-hidden="true">
            <div className="orbit orbit-a" />
            <div className="orbit orbit-b" />
            <div className="orbit orbit-c" />
            <div className="art-core">
              <span>V</span>
              <small>INNOVATE · PARTICIPATE</small>
            </div>
            <div className="floating-card card-top">
              IDEAS <b>→</b>
            </div>
            <div className="floating-card card-bottom">
              <span className="tiny-dot" />
              YOUR NEXT BIG MOMENT
            </div>
          </div>

          <a className="scroll-cue" href="#about">
            <span>SCROLL TO EXPLORE</span>
            <ArrowDown size={15} />
          </a>
        </section>

        {/* ABOUT */}

        <section className="about section-wrap" id="about">
          <div className="section-kicker">WELCOME TO VIKAS 2K26</div>

          <div className="about-grid">
            <div>
              <h2>
                Where curiosity
                <br />
                meets <span className="gradient-text">possibility.</span>
              </h2>
            </div>

            <div className="about-text">
              <p>
                VIKAS 2K26 is a two-day annual event featuring technical,
                non-technical and special sessions, organized by the
                Institution's Innovation Council (IIC) of Sree Rama
                Engineering College.
              </p>

              <p>
                Explore exciting events, showcase your talent, share ideas
                and be part of an unforgettable experience.
              </p>
            </div>
          </div>

          <div className="stats-row">
            <div>
              <strong>08</strong>
              <span>Events & sessions</span>
            </div>
            <div>
              <strong>03</strong>
              <span>Categories</span>
            </div>
            <div>
              <strong>02</strong>
              <span>Days of celebration</span>
            </div>
          </div>
        </section>

        {/* EVENTS */}

        <section className="events-section section-wrap" id="events">
          <div className="section-heading">
            <div>
              <div className="section-kicker">PICK YOUR EXPERIENCE</div>
              <h2>
                Explore the <span className="gradient-text">events.</span>
              </h2>
            </div>

            <p>
              Discover your interests, choose an event and register
              separately for each experience.
            </p>
          </div>

          <EventSection title="TECHNICAL EVENTS" items={technical} />

          <EventSection
            title="NON-TECHNICAL EVENTS"
            items={nonTechnical}
            className="non-tech-heading"
          />

          <EventSection
            title="SPECIAL SESSIONS"
            items={specialSessions}
            className="special-heading"
          />
        </section>

        {/* REGISTRATION */}

        <section
          className="registration-section section-wrap"
          id="registration"
        >
          <div className="registration-intro">
            <div className="section-kicker">TAKE YOUR PLACE</div>

            <h2>
              Your VIKAS
              <br />
              <span className="gradient-text">journey starts here.</span>
            </h2>

            <p>
              Select an event and fill in your details. Maya Srishti
              requires team registration. All other events use individual
              registration.
            </p>

            <div className="secure-note">
              <span className="secure-icon">✓</span>
              Registration and payment details will be collected for verification.
            </div>
          </div>

          <div className="form-card">
            {!selectedEvent ? (
              <div className="empty-form">
                <div className="empty-icon">
                  <ArrowDown size={25} />
                </div>

                <h3>Choose your event first</h3>

                <p>
                  Go to the Events section and select an event to open
                  its registration form here.
                </p>

                <a href="#events" className="text-link">
                  Browse all events <ArrowRight size={16} />
                </a>
              </div>
            ) : (
              <>
                <div className="form-topline">
                  <span>EVENT REGISTRATION</span>

                  <button
                    type="button"
                    className="clear-selection"
                    onClick={() => {
                      setSelectedEvent(null);
                      setForm(initialForm);
                      setScreenshot(null);
                      setMessage(null);
                    }}
                  >
                    Change event
                  </button>
                </div>

                <div className="selected-event">
                  <span className={`event-icon ${selectedEvent.color}`}>
                    {React.createElement(selectedEvent.icon, { size: 21 })}
                  </span>

                  <div>
                    <small>
                      {selectedEvent.category} · {selectedEvent.type}
                    </small>
                    <h3>{selectedEvent.name}</h3>
                  </div>
                </div>

                <div className="event-detail">
                  <p>{selectedEvent.description}</p>

                  {selectedEvent.rules.length > 0 && (
                    <>
                      <h4>Rules & Guidelines</h4>
                      <ul>
                        {selectedEvent.rules.map((rule, index) => (
                          <li key={index}>{rule}</li>
                        ))}
                      </ul>
                    </>
                  )}

                  <h4>What to Expect</h4>
                  <p>{selectedEvent.expectations}</p>
                </div>

                <div className="fee-display">
                  <span>Registration Fee</span>
                  <strong>₹{selectedEvent.fee}</strong>

                  {selectedEvent.registrationType === "team" && (
                    <small>Per team · Maximum 3 members</small>
                  )}

                  {selectedEvent.registrationType === "individual" && (
                    <small>Per participant</small>
                  )}
                </div>

                <form onSubmit={submitRegistration}>
                  <div className="form-grid">
                    <label className="full-field">
                      {selectedEvent.registrationType === "team"
                        ? "Team Leader Name *"
                        : "Full Name *"}

                      <input
                        required
                        value={form.fullName}
                        onChange={(e) =>
                          update("fullName", e.target.value)
                        }
                        placeholder="Enter your full name"
                        autoComplete="name"
                      />
                    </label>

                    <label>
                      Email address *

                      <input
                        required
                        type="email"
                        value={form.email}
                        onChange={(e) =>
                          update("email", e.target.value)
                        }
                        placeholder="you@example.com"
                        autoComplete="email"
                      />
                    </label>

                    <label>
                      Phone number *

                      <input
                        required
                        type="tel"
                        inputMode="tel"
                        pattern="[0-9+() -]{8,18}"
                        value={form.phone}
                        onChange={(e) =>
                          update("phone", e.target.value)
                        }
                        placeholder="Enter phone number"
                        autoComplete="tel"
                      />
                    </label>

                    <label className="full-field">
                      College / Institution *

                      <input
                        required
                        value={form.college}
                        onChange={(e) =>
                          update("college", e.target.value)
                        }
                        placeholder="Enter your college name"
                      />
                    </label>

                    <label>
                      Department *

                      <input
                        required
                        value={form.department}
                        onChange={(e) =>
                          update("department", e.target.value)
                        }
                        placeholder="e.g. CSE, ECE"
                      />
                    </label>

                    <label>
                      Year of study *

                      <select
                        required
                        value={form.year}
                        onChange={(e) =>
                          update("year", e.target.value)
                        }
                      >
                        <option value="">Select year</option>
                        <option>1st Year</option>
                        <option>2nd Year</option>
                        <option>3rd Year</option>
                        <option>4th Year</option>
                        <option>Other</option>
                      </select>
                    </label>

                    {selectedEvent.registrationType === "team" && (
                      <>
                        <div className="full-field">
                          <h4>Team Members</h4>
                          <p>
                            Maximum 3 members including the team leader.
                          </p>
                        </div>

                        <label className="full-field">
                          Member 2 Name *

                          <input
                            required
                            value={form.member2}
                            onChange={(e) =>
                              update("member2", e.target.value)
                            }
                            placeholder="Enter second member name"
                          />
                        </label>

                        <label className="full-field">
                          Member 3 Name *

                          <input
                            required
                            value={form.member3}
                            onChange={(e) =>
                              update("member3", e.target.value)
                            }
                            placeholder="Enter third member name"
                          />
                        </label>
                      </>
                    )}
                  </div>

                  {/* PAYMENT SECTION */}

                  <div className="payment-section">
                    <div className="section-kicker">PAYMENT DETAILS</div>

                    <h3>Complete your payment</h3>

                    <p>
                      Pay the exact registration fee using any UPI app.
                      You can use Google Pay, PhonePe, Paytm or another UPI app.
                    </p>

                    <div className="payment-amount">
                      <span>Amount to pay</span>
                      <strong>₹{selectedEvent.fee}</strong>
                    </div>

                    <div className="payment-qr">
                      <img
                        src={QR_IMAGE_URL}
                        alt="VIKAS 2K26 payment QR code"
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                        }}
                      />
                      <span>Scan this QR code to pay</span>
                    </div>

                    <label className="full-field payment-label">
                      UPI Transaction ID / UTR Number *

                      <input
                        required
                        value={form.transactionId}
                        onChange={(e) =>
                          update("transactionId", e.target.value)
                        }
                        placeholder="Enter your payment transaction ID"
                      />
                    </label>

                    <label className="full-field payment-label">
                      Upload Payment Screenshot *

                      <input
                        id="payment-screenshot"
                        required
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        onChange={handleScreenshot}
                      />

                      <small>
                        JPG, PNG or WEBP · Maximum file size: 5 MB
                      </small>
                    </label>

                    {screenshot && (
                      <div className="upload-confirmation">
                        <CheckCircle2 size={17} />
                        {screenshot.name}
                      </div>
                    )}
                  </div>

                  <p className="form-disclaimer">
                    By submitting, you confirm that the information
                    provided is correct and may be used by the VIKAS 2K26
                    organizing team for event coordination. Your payment
                    will be manually verified by the organizers.
                  </p>

                  <button
                    className="button button-primary submit-button"
                    type="submit"
                    disabled={submitting}
                  >
                    {submitting ? "Submitting..." : "Submit Registration"}
                    {!submitting && <ArrowRight size={17} />}
                  </button>
                </form>

                {message && (
                  <div
                    className={`form-message ${message.type}`}
                    role="status"
                  >
                    {message.text}
                  </div>
                )}
              </>
            )}
          </div>
        </section>

        {/* CLOSING BANNER */}

        <section className="closing-banner">
          <div className="section-kicker">14—15 DECEMBER 2026</div>

          <h2>
            Be there. Be part of{" "}
            <span className="gradient-text">VIKAS.</span>
          </h2>

          <a className="button button-primary" href="#events">
            Find your event <ArrowRight size={17} />
          </a>
        </section>
      </main>

      {/* FOOTER */}

      <footer className="footer">
        <a className="brand" href="#home">
          <span className="brand-mark">V</span>
          <span>
            VIKAS <b>2K26</b>
          </span>
        </a>

        <div>
          <b>Sree Rama Engineering College</b>
          <span>
            Organized by Institution's Innovation Council (IIC)
          </span>
        </div>

        <span className="copyright">© 2026 VIKAS 2K26</span>
      </footer>
    </div>
  );
}

// ==========================================
// EVENT CARD
// ==========================================

function EventCard({ event, onSelect }) {
  const Icon = event.icon;

  return (
    <article className={`event-card ${event.color}`}>
      <div className="event-card-top">
        <span className={`event-icon ${event.color}`}>
          <Icon size={22} />
        </span>

        <span className="event-number">{event.number}</span>
      </div>

      <div className="event-category">
        {event.category.toUpperCase()}
      </div>

      <h3>{event.name}</h3>

      <p>{event.description}</p>

      <div className="event-card-fee">
        {event.fee === null
          ? "Fee to be announced"
          : `₹${event.fee} ${
              event.registrationType === "team"
                ? "per team"
                : "per participant"
            }`}
      </div>

      <button
        className="event-register"
        onClick={() => onSelect(event)}
        disabled={event.fee === null}
      >
        {event.fee === null
          ? "Registration not open yet"
          : "View details & register"}
        {event.fee !== null && <ArrowRight size={16} />}
      </button>
    </article>
  );
}

export default App;
