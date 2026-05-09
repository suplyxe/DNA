import Image from "next/image";
import { Crosshair, Radio, Shield, Trophy, Users } from "lucide-react";

const clanLogo =
  "https://cdn.discordapp.com/attachments/1502776113854943422/1502776125368041672/content.png?ex=6a00f0d4&is=69ff9f54&hm=36011d97d4096bbd24ec2019ea6ddb23369f977ab3314f707fbbbfff4e4193ee";
const discordInvite = "https://discord.gg/mq2wpmqmkb";

const stats = [
  { label: "Squad Focus", value: "Ranked" },
  { label: "Region", value: "EU-MENA" },
  { label: "Style", value: "Aggressive" }
];

const values = [
  {
    icon: Crosshair,
    title: "Sharp Plays",
    text: "Fast rotations, clean comms, and confident fights."
  },
  {
    icon: Shield,
    title: "Clan First",
    text: "No ego plays. We win rounds together and review losses together."
  },
  {
    icon: Trophy,
    title: "Rank Push",
    text: "Built for members who want better aim, tighter squads, and higher ranks."
  }
];

const rules = [
  "Respect teammates, opponents, and staff.",
  "No cheating, exploits, account sharing, or boosting.",
  "Use clear comms during ranked, scrims, and tournaments.",
  "Be on time for matches and tell the squad if you cannot play.",
  "Follow captain calls during official games.",
  "Keep drama, toxicity, and spam out of clan channels."
];

export default function Home() {
  return (
    <main className="site-shell">
      <section className="hero" aria-label="DNA Blood Strike clan home">
        <nav className="topbar" aria-label="Main navigation">
          <a className="brand" href="#home" aria-label="DNA clan home">
            <Image
              src={clanLogo}
              alt="DNA clan logo"
              width={44}
              height={44}
              priority
              unoptimized
            />
            <span>DNA</span>
          </a>
          <div className="nav-links">
            <a href="#roster">Roster</a>
            <a href="#rules">Rules</a>
            <a href="#join">Join</a>
          </div>
        </nav>

        <div className="hero-content" id="home">
          <div className="hero-copy">
            <p className="eyebrow">Blood Strike Clan</p>
            <h1>DNA</h1>
            <p className="tagline">
              A focused Blood Strike squad for ranked pressure, clean teamplay, and players
              who show up ready to fight.
            </p>
            <div className="hero-actions">
              <a className="primary-action" href="/apply">
                <Users size={18} aria-hidden="true" />
                Apply
              </a>
              <a className="secondary-action" href="#roster">
                <Radio size={18} aria-hidden="true" />
                View Squad
              </a>
            </div>
          </div>

          <div className="logo-stage" aria-label="DNA clan logo showcase">
            <div className="logo-ring">
              <Image
                src={clanLogo}
                alt="DNA clan logo"
                width={310}
                height={310}
                priority
                unoptimized
              />
            </div>
          </div>
        </div>

        <div className="stat-strip" aria-label="Clan overview">
          {stats.map((stat) => (
            <div key={stat.label}>
              <span>{stat.label}</span>
              <strong>{stat.value}</strong>
            </div>
          ))}
        </div>
      </section>

      <section className="section-panel" id="roster" aria-label="Clan strengths">
        <div className="section-heading">
          <p className="eyebrow">DNA Standard</p>
          <h2>Built for coordinated fights</h2>
        </div>
        <div className="value-grid">
          {values.map((item) => {
            const Icon = item.icon;
            return (
              <article className="value-card" key={item.title}>
                <Icon size={24} aria-hidden="true" />
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="section-panel" id="rules" aria-label="DNA clan rules">
        <div className="section-heading">
          <p className="eyebrow">Esport Rules</p>
          <h2>Simple rules, serious squad</h2>
        </div>
        <div className="rules-grid">
          {rules.map((rule, index) => (
            <article className="rule-card" key={rule}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <p>{rule}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="join-band" id="join" aria-label="Join DNA">
        <div>
          <p className="eyebrow">Recruitment</p>
          <h2>Ready to wear the DNA tag?</h2>
          <p>
            Bring teamwork, activity, and respect. The rest can be trained in scrims and
            ranked sessions.
          </p>
        </div>
        <a className="primary-action" href={discordInvite} target="_blank" rel="noreferrer">
          <Users size={18} aria-hidden="true" />
          Join Discord
        </a>
      </section>
    </main>
  );
}
