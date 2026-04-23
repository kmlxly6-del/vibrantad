import type { Metadata } from 'next'
import { services } from '@/data/services'
import styles from './page.module.css'

export const metadata: Metadata = {
  title: 'Contact VibrantAd | Start Your Next Digital Project',
  description:
    'Contact VibrantAd for web development, social media, AI automation, SEO, and creative services in Malaysia.',
}

const quickPoints = [
  'Share your goals, timeline, and target audience',
  'Get a response within one working day',
  'Receive a practical recommendation, not a bloated scope',
]

const faqs = [
  {
    question: 'What should I include in the brief?',
    answer:
      'The most useful details are your business goal, what you need help with, target timeline, and any current blockers or references.',
  },
  {
    question: 'Can we ask for just one service first?',
    answer:
      'Yes. Many clients start with one focused scope such as a landing page, campaign launch, or social content sprint before expanding.',
  },
  {
    question: 'Do you work with internal teams?',
    answer:
      'Yes. We often collaborate with founders, in-house marketers, and operations teams so the final setup is easier to manage after launch.',
  },
]

export default function ContactPage() {
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroGlowLeft} />
        <div className={styles.heroGlowRight} />
        <div className={styles.gridOverlay} />

        <div className={styles.container}>
          <div className={styles.heroContent}>
            <div>
              <div className={styles.heroLabel}>Contact Us</div>
              <h1 className={styles.heroTitle}>
                Let&rsquo;s turn the next idea
                <span> into a stronger digital presence.</span>
              </h1>
              <p className={styles.heroSub}>
                Whether you need a sharper website, a smarter campaign engine, or clearer creative direction, tell us
                what you&rsquo;re building and where you feel stuck.
              </p>
            </div>

            <div className={styles.heroCard}>
              <div className={styles.heroCardMetric}>Within 24 hours</div>
              <p className={styles.heroCardText}>Typical response time for new project enquiries on working days.</p>
              <ul className={styles.quickList}>
                {quickPoints.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.layout}>
            <div className={styles.formWrap}>
              <div className={styles.formHeader}>
                <p className={styles.kicker}>Project Brief</p>
                <h2 className={styles.formTitle}>Tell us what you need</h2>
                <p className={styles.formSub}>
                  The more context you share, the faster we can recommend the right next step.
                </p>
              </div>

              <form className={styles.form}>
                <div className={styles.row}>
                  <div className={styles.field}>
                    <label className={styles.label} htmlFor="firstName">
                      First Name
                    </label>
                    <input id="firstName" type="text" placeholder="Alya" className={styles.input} />
                  </div>
                  <div className={styles.field}>
                    <label className={styles.label} htmlFor="lastName">
                      Last Name
                    </label>
                    <input id="lastName" type="text" placeholder="Rahman" className={styles.input} />
                  </div>
                </div>

                <div className={styles.row}>
                  <div className={styles.field}>
                    <label className={styles.label} htmlFor="email">
                      Email
                    </label>
                    <input id="email" type="email" placeholder="you@company.com" className={styles.input} />
                  </div>
                  <div className={styles.field}>
                    <label className={styles.label} htmlFor="phone">
                      Phone
                    </label>
                    <input id="phone" type="tel" placeholder="+60 12-345 6789" className={styles.input} />
                  </div>
                </div>

                <div className={styles.row}>
                  <div className={styles.field}>
                    <label className={styles.label} htmlFor="company">
                      Company
                    </label>
                    <input id="company" type="text" placeholder="Your brand or company name" className={styles.input} />
                  </div>
                  <div className={styles.field}>
                    <label className={styles.label} htmlFor="budget">
                      Budget Range
                    </label>
                    <select id="budget" className={styles.input} defaultValue="">
                      <option value="" disabled>
                        Select a range
                      </option>
                      <option>Below RM5,000</option>
                      <option>RM5,000 - RM15,000</option>
                      <option>RM15,000 - RM30,000</option>
                      <option>RM30,000+</option>
                    </select>
                  </div>
                </div>

                <div className={styles.row}>
                  <div className={styles.field}>
                    <label className={styles.label} htmlFor="service">
                      Service Interested In
                    </label>
                    <select id="service" className={styles.input} defaultValue="">
                      <option value="" disabled>
                        Choose a service
                      </option>
                      {services.map((service) => (
                        <option key={service.slug}>{service.title}</option>
                      ))}
                    </select>
                  </div>
                  <div className={styles.field}>
                    <label className={styles.label} htmlFor="timeline">
                      Desired Timeline
                    </label>
                    <select id="timeline" className={styles.input} defaultValue="">
                      <option value="" disabled>
                        Select timeline
                      </option>
                      <option>ASAP</option>
                      <option>Within 2-4 weeks</option>
                      <option>Within 1-2 months</option>
                      <option>Just exploring</option>
                    </select>
                  </div>
                </div>

                <div className={styles.field}>
                  <label className={styles.label} htmlFor="project">
                    Project Goals
                  </label>
                  <textarea
                    id="project"
                    rows={6}
                    placeholder="Share the problem you want to solve, your target audience, and what success would look like."
                    className={`${styles.input} ${styles.textarea}`}
                  />
                </div>

                <button type="submit" className={styles.submitButton}>
                  Send Project Enquiry
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <path
                      d="M3.75 9H14.25M14.25 9L10.5 5.25M14.25 9L10.5 12.75"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </form>
            </div>

            <aside className={styles.info}>
              <div className={styles.infoCard}>
                <p className={styles.kicker}>Direct Contact</p>
                <div className={styles.infoItem}>
                  <div className={styles.infoLabel}>Phone</div>
                  <a href="tel:+60361433313" className={styles.infoValue}>
                    +60 3-6143 3313
                  </a>
                  <a href="tel:+60139254088" className={styles.infoValue}>
                    +60 13-925 4088
                  </a>
                </div>
                <div className={styles.infoItem}>
                  <div className={styles.infoLabel}>Email</div>
                  <a href="mailto:hello@vibrantad.com" className={styles.infoValue}>
                    hello@vibrantad.com
                  </a>
                </div>
                <div className={styles.infoItem}>
                  <div className={styles.infoLabel}>Office</div>
                  <p className={styles.infoValue}>
                    No 37, Level 2 &amp; 3, Jalan PJU 5/20E,
                    <br />
                    Kota Damansara, 47810 PJ, Selangor
                  </p>
                </div>
              </div>

              <a
                href="https://wa.me/60139254088?text=Hi%20VibrantAd%2C%20I%27d%20like%20to%20discuss%20a%20project."
                className={styles.waButton}
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
                </svg>
                Chat on WhatsApp
              </a>

              <div className={styles.faqCard}>
                <p className={styles.kicker}>Before You Submit</p>
                <div className={styles.faqList}>
                  {faqs.map((item) => (
                    <article key={item.question} className={styles.faqItem}>
                      <h3>{item.question}</h3>
                      <p>{item.answer}</p>
                    </article>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  )
}
