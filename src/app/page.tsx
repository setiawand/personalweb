import Link from "next/link";
import styles from "./page.module.css";
import { contacts, experiences, hobbies, profile } from "@/data/profile";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <section className={styles.hero} id="tentang">
          <span className={styles.greeting}>Halo, saya</span>
          <h1 className={styles.name}>{profile.name}</h1>
          <p className={styles.role}>{profile.role}</p>
          <p className={styles.tagline}>{profile.tagline}</p>

          <div className={styles.about}>
            {profile.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className={styles.facts}>
            {profile.facts.map((fact) => (
              <div key={fact.label} className={styles.factItem}>
                <span className={styles.factLabel}>{fact.label}</span>
                <span className={styles.factValue}>{fact.value}</span>
              </div>
            ))}
          </div>

          <div className={styles.heroActions}>
            <Link href="#kontak" className={styles.primaryAction}>
              Hubungi saya
            </Link>
            <Link href="#pengalaman" className={styles.secondaryAction}>
              Lihat pengalaman
            </Link>
          </div>
        </section>

        <section className={styles.section} id="hobi">
          <header className={styles.sectionHeader}>
            <span className={styles.sectionEyebrow}>Hobi & Minat</span>
            <h2 className={styles.sectionTitle}>Hal yang membuat saya berenergi</h2>
            <p className={styles.sectionDescription}>
              Aktivitas ini menjaga rasa penasaran dan memengaruhi cara saya
              mendesain serta menulis kode.
            </p>
          </header>
          <div className={styles.cardGrid}>
            {hobbies.map((hobby) => (
              <article key={hobby.title} className={styles.card}>
                <h3>{hobby.title}</h3>
                <p>{hobby.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.section} id="pengalaman">
          <header className={styles.sectionHeader}>
            <span className={styles.sectionEyebrow}>Pengalaman</span>
            <h2 className={styles.sectionTitle}>Jejak karier profesional</h2>
            <p className={styles.sectionDescription}>
              Sorotan pekerjaan dan proyek yang paling berkesan selama
              perjalanan saya di dunia teknologi.
            </p>
          </header>
          <div className={styles.timeline}>
            {experiences.map((experience) => (
              <article key={experience.company} className={styles.timelineItem}>
                <div className={styles.timelineHeader}>
                  <div>
                    <h3>{experience.role}</h3>
                    <p className={styles.company}>{experience.company}</p>
                  </div>
                  <span className={styles.period}>{experience.period}</span>
                </div>
                <p className={styles.timelineDescription}>
                  {experience.description}
                </p>
                <ul className={styles.highlights}>
                  {experience.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
                <div className={styles.stack}>
                  {experience.stack.map((tech) => (
                    <span key={tech} className={styles.techChip}>
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.section} id="kontak">
          <header className={styles.sectionHeader}>
            <span className={styles.sectionEyebrow}>Kontak</span>
            <h2 className={styles.sectionTitle}>Mari berkolaborasi</h2>
            <p className={styles.sectionDescription}>
              Saya senang berdiskusi tentang ide baru, peluang kerja sama, atau
              sekadar bertukar pikiran. Pilih kanal yang paling nyaman untuk
              Anda.
            </p>
          </header>
          <div className={styles.contactList}>
            {contacts.map((contact) => (
              <a
                key={contact.label}
                href={contact.href}
                className={styles.contactCard}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className={styles.contactLabel}>{contact.label}</span>
                <span className={styles.contactValue}>{contact.value}</span>
              </a>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
