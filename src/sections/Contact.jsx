import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion as Motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { FaGithub, FaInstagram, FaLinkedin } from 'react-icons/fa';
import { contact } from '../data/content.js';
import * as styles from './Contact.css.ts';

const EMAIL_ADDRESS = 'muthuramansaravanan31@gmail.com';
const PHONE_NUMBER = '9087615536';

const TOPICS = [
  'Software Role',
  'Project Collaboration',
  'Photography',
  'Say Hello',
];

const SOCIAL_PORTALS = [
  {
    name: 'GitHub',
    handle: '@muthuram07',
    href: contact.github,
    icon: FaGithub,
    accent: '#e2e8f0',
  },
  {
    name: 'LinkedIn',
    handle: 'muthuraman-saravanan',
    href: contact.linkedin,
    icon: FaLinkedin,
    accent: '#38bdf8',
  },
  {
    name: 'Instagram',
    handle: '@muthu._.s',
    href: contact.instagram,
    icon: FaInstagram,
    accent: '#f472b6',
  },
];

function formatIstTime() {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }).format(new Date());
  } catch {
    return 'IST (UTC+5:30)';
  }
}

export default function Contact() {
  const [copiedField, setCopiedField] = useState('');
  const [istTime, setIstTime] = useState(formatIstTime);
  const [selectedTopic, setSelectedTopic] = useState(TOPICS[0]);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [messageText, setMessageText] = useState('');
  const [errorText, setErrorText] = useState('');
  const [dispatched, setDispatched] = useState(false);

  const consoleRef = useRef(null);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 150, damping: 22 });
  const smoothY = useSpring(pointerY, { stiffness: 150, damping: 22 });
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-5, 5]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [5, -5]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIstTime(formatIstTime());
    }, 30000);
    return () => window.clearInterval(timer);
  }, []);

  const copyText = async (value, fieldId) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(fieldId);
      window.setTimeout(() => {
        setCopiedField((prev) => (prev === fieldId ? '' : prev));
      }, 2200);
    } catch {
      // Clipboard API unavailable in restricted contexts; ignore gracefully
    }
  };

  const handleConsoleMove = (e) => {
    const el = consoleRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    pointerX.set((e.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleConsoleLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const composedBody = `Hi Muthuraman,\n\n${messageText.trim()}\n\n— ${senderName.trim()}${
    senderEmail.trim() ? ` (${senderEmail.trim()})` : ''
  }`;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!senderName.trim() || !messageText.trim()) {
      setErrorText('Please include your name and a short message before dispatching.');
      return;
    }
    if (senderEmail.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(senderEmail.trim())) {
      setErrorText('Please enter a valid email address.');
      return;
    }

    setErrorText('');
    setDispatched(true);

    const subject = encodeURIComponent(`[Portfolio · ${selectedTopic}] from ${senderName.trim()}`);
    const body = encodeURIComponent(composedBody);
    window.location.href = `mailto:${EMAIL_ADDRESS}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className={styles.contactSection} aria-label="Contact Muthuraman">
      <div className={styles.topDividerGlow} aria-hidden="true" />

      {/* Subtle Orbital Signal Horizon SVG */}
      <div className={styles.signalBackdrop} aria-hidden="true">
        <svg viewBox="0 0 1000 500" className={styles.signalArcs}>
          <defs>
            <linearGradient id="contactArcGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#6366f1" stopOpacity="0" />
              <stop offset="50%" stopColor="#22d3ee" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
            </linearGradient>
          </defs>
          <circle cx="500" cy="480" r="240" fill="none" stroke="url(#contactArcGrad)" strokeWidth="1" />
          <circle
            cx="500"
            cy="480"
            r="340"
            fill="none"
            stroke="url(#contactArcGrad)"
            strokeWidth="1"
            strokeDasharray="10 14"
          />
          <circle cx="500" cy="480" r="440" fill="none" stroke="url(#contactArcGrad)" strokeWidth="0.8" />
        </svg>
      </div>

      <div className={styles.contactContainer}>
        {/* Editorial Header */}
        <Motion.div
          className={styles.headerArea}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
        >
          <span className={styles.eyebrowBadge}>
            <span className={styles.eyebrowDot} aria-hidden="true" />
            03 // Signal & Connection
          </span>

          <h2 className={styles.sectionTitle}>
            Let&apos;s Build{' '}
            <span className={styles.titleOutline}>Together</span>
          </h2>

          <p className={styles.sectionLead}>
            Interested in working together or discussing Java, cloud systems, and web craft?
            Reach out directly via email, phone, or the signal composer below.
          </p>
        </Motion.div>

        {/* Asymmetric Split Stage */}
        <div className={styles.splitGrid}>
          {/* Left Plane: Direct Channels & Social Portals */}
          <Motion.div
            className={styles.channelsColumn}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            {/* Primary Email Beacon */}
            <div className={styles.emailBeaconCard}>
              <div className={styles.cardAmbientGlow} aria-hidden="true" />
              <div className={styles.cardMetaRow}>
                <span className={styles.monoLabel}>
                  <Mail size={14} />
                  Direct Mail
                </span>

                <button
                  type="button"
                  className={styles.copyPillButton}
                  onClick={() => copyText(EMAIL_ADDRESS, 'email')}
                  aria-label="Copy email address"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check size={13} />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={13} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <a href={contact.email} className={styles.emailAnchor}>
                <span>{EMAIL_ADDRESS}</span>
                <ArrowUpRight size={20} style={{ flexShrink: 0 }} />
              </a>
            </div>

            {/* Phone & Location Pair */}
            <div className={styles.telemetryPair}>
              <div className={styles.telemetryTile}>
                <div className={styles.cardMetaRow}>
                  <span className={styles.monoLabel}>
                    <Phone size={13} />
                    Phone
                  </span>
                  <button
                    type="button"
                    className={styles.copyPillButton}
                    onClick={() => copyText(PHONE_NUMBER, 'phone')}
                    aria-label="Copy phone number"
                  >
                    {copiedField === 'phone' ? (
                      <>
                        <Check size={12} />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy size={12} />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <a href={`tel:${PHONE_NUMBER}`} className={styles.tileValueLink}>
                  <span>{PHONE_NUMBER}</span>
                </a>
                <span className={styles.tileSubtext}>Direct voice / WhatsApp</span>
              </div>

              <div className={styles.telemetryTile}>
                <span className={styles.monoLabel}>
                  <MapPin size={13} />
                  Base Location
                </span>
                <span className={styles.tileValueText}>Madurai, Tamil Nadu</span>
                <span className={styles.tileSubtext}>Local time · {istTime} IST</span>
              </div>
            </div>

            {/* Magnetic Social Portals */}
            <div className={styles.socialGrid}>
              {SOCIAL_PORTALS.map((portal) => {
                const PortalIcon = portal.icon;
                return (
                  <a
                    key={portal.name}
                    href={portal.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.socialPortal}
                    aria-label={`${portal.name} (${portal.handle})`}
                  >
                    <div className={styles.socialPortalTop}>
                      <PortalIcon size={20} style={{ color: portal.accent }} />
                      <ArrowUpRight size={16} style={{ color: '#94a3b8' }} />
                    </div>
                    <div>
                      <div className={styles.socialPortalName}>{portal.name}</div>
                      <div className={styles.socialPortalHandle}>{portal.handle}</div>
                    </div>
                  </a>
                );
              })}
            </div>
          </Motion.div>

          {/* Right Plane: 3D Signal Dispatch Console */}
          <Motion.div
            ref={consoleRef}
            className={styles.consoleShell}
            onPointerMove={handleConsoleMove}
            onPointerLeave={handleConsoleLeave}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            <Motion.div className={styles.consoleCard} style={{ rotateX, rotateY }}>
              <div className={styles.consoleHeader}>
                <div>
                  <span className={styles.monoLabel}>DISPATCH // COMPOSE</span>
                  <h3 className={styles.consoleTitle}>Send a Quick Note</h3>
                </div>
              </div>

              {/* Topic Chips */}
              <div className={styles.topicRow} role="group" aria-label="Message topic">
                {TOPICS.map((topic) => {
                  const isActive = selectedTopic === topic;
                  return (
                    <button
                      key={topic}
                      type="button"
                      onClick={() => setSelectedTopic(topic)}
                      aria-pressed={isActive}
                      className={`${styles.topicChip} ${isActive ? styles.topicChipActive : ''}`}
                    >
                      {topic}
                    </button>
                  );
                })}
              </div>

              <form onSubmit={handleSubmit} className={styles.dispatchForm} noValidate>
                <div className={styles.fieldRow}>
                  <div className={styles.fieldGroup}>
                    <label htmlFor="contact-name" className={styles.fieldLabel}>
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={senderName}
                      onChange={(e) => {
                        setSenderName(e.target.value);
                        if (errorText) setErrorText('');
                      }}
                      placeholder="Alex Mercer"
                      className={styles.textInput}
                      required
                    />
                  </div>

                  <div className={styles.fieldGroup}>
                    <label htmlFor="contact-email" className={styles.fieldLabel}>
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={senderEmail}
                      onChange={(e) => {
                        setSenderEmail(e.target.value);
                        if (errorText) setErrorText('');
                      }}
                      placeholder="alex@example.com"
                      className={styles.textInput}
                    />
                  </div>
                </div>

                <div className={styles.fieldGroup}>
                  <label htmlFor="contact-message" className={styles.fieldLabel}>
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    value={messageText}
                    onChange={(e) => {
                      setMessageText(e.target.value);
                      if (errorText) setErrorText('');
                    }}
                    placeholder="Tell me about your team, role, or project idea..."
                    className={styles.textArea}
                    required
                  />
                </div>

                {errorText && (
                  <p role="alert" className={styles.formError}>
                    {errorText}
                  </p>
                )}

                <AnimatePresence>
                  {dispatched && (
                    <Motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className={styles.statusNotice}
                    >
                      <span>
                        Mail client opened! If no mail app launched, copy your drafted note directly.
                      </span>
                      <button
                        type="button"
                        className={styles.copyPillButton}
                        onClick={() => copyText(composedBody, 'draft')}
                      >
                        {copiedField === 'draft' ? (
                          <>
                            <Check size={12} />
                            <span>Copied Draft</span>
                          </>
                        ) : (
                          <>
                            <Copy size={12} />
                            <span>Copy Draft</span>
                          </>
                        )}
                      </button>
                    </Motion.div>
                  )}
                </AnimatePresence>

                <div className={styles.formFooter}>
                  <span className={styles.tileSubtext}>
                    Opens your mail client → {EMAIL_ADDRESS}
                  </span>

                  <button type="submit" className={styles.submitCta}>
                    <span>Send Transmission</span>
                    <Send size={16} />
                  </button>
                </div>
              </form>
            </Motion.div>
          </Motion.div>
        </div>
      </div>
    </section>
  );
}
