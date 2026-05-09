"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Send, ShieldCheck, Users } from "lucide-react";
import { FormEvent, useState } from "react";

const clanLogo =
  "https://cdn.discordapp.com/attachments/1502776113854943422/1502776125368041672/content.png?ex=6a00f0d4&is=69ff9f54&hm=36011d97d4096bbd24ec2019ea6ddb23369f977ab3314f707fbbbfff4e4193ee";

const requirements = [
  "Blood Strike rank must be Legendary.",
  "Account level must be 40 or higher.",
  "Player must be active in EU-MENA time zones.",
  "Player must respect staff, teammates, and match rules."
];

const terms = [
  "I will not cheat, exploit, boost, or share accounts.",
  "I will follow captain calls during scrims, ranked, and tournaments.",
  "I accept that toxic behavior can remove me from DNA."
];

export default function ApplyPage() {
  const [modalAgreed, setModalAgreed] = useState(false);
  const [modalAccepted, setModalAccepted] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!modalAccepted) {
      return;
    }

    setSubmitted(true);
  }

  return (
    <main className="apply-shell">
      {!modalAccepted && (
        <div className="apply-modal-overlay" role="presentation">
          <section
            className="apply-modal"
            aria-labelledby="apply-modal-title"
            aria-modal="true"
            role="dialog"
          >
            <div className="modal-icon">
              <ShieldCheck size={30} aria-hidden="true" />
            </div>
            <p className="eyebrow">DNA Entry Check</p>
            <h2 id="apply-modal-title">Confirm before joining</h2>
            <p className="modal-copy">
              DNA recruitment is for players who meet the competitive requirements and
              accept the clan terms before submitting an application.
            </p>

            <div className="modal-list" aria-label="DNA application terms">
              <div>
                <CheckCircle2 size={18} aria-hidden="true" />
                <span>My current rank is Legendary or Mythic.</span>
              </div>
              <div>
                <CheckCircle2 size={18} aria-hidden="true" />
                <span>My account level is 40 or higher.</span>
              </div>
              {terms.map((term) => (
                <div key={term}>
                  <CheckCircle2 size={18} aria-hidden="true" />
                  <span>{term}</span>
                </div>
              ))}
            </div>

            <label className="modal-check">
              <input
                type="checkbox"
                checked={modalAgreed}
                onChange={(event) => setModalAgreed(event.target.checked)}
              />
              <span>I confirm I meet the requirements and agree to all DNA terms.</span>
            </label>

            <button
              className="primary-action modal-action"
              type="button"
              disabled={!modalAgreed}
              onClick={() => setModalAccepted(true)}
            >
              Continue to Join Form
            </button>
          </section>
        </div>
      )}

      <nav className="apply-topbar" aria-label="Application navigation">
        <Link className="back-link" href="/">
          <ArrowLeft size={18} aria-hidden="true" />
          Back to DNA
        </Link>
        <Image src={clanLogo} alt="DNA clan logo" width={42} height={42} priority unoptimized />
      </nav>

      <section className="apply-hero" aria-label="DNA application form">
        <div className="apply-intro">
          <p className="eyebrow">DNA Recruitment</p>
          <h1>Join the squad</h1>
          <p>
            DNA is for competitive Blood Strike players who meet the minimum rank,
            level, and discipline standards before joining clan activities.
          </p>

          <div className="requirement-list" aria-label="Application requirements">
            {requirements.map((requirement) => (
              <div className="requirement-item" key={requirement}>
                <CheckCircle2 size={20} aria-hidden="true" />
                <span>{requirement}</span>
              </div>
            ))}
          </div>
        </div>

        <form className="apply-form" onSubmit={handleSubmit}>
          <section className="form-section" aria-label="Player details">
            <div className="form-header">
              <Users size={22} aria-hidden="true" />
              <div>
                <p className="eyebrow">Join Form</p>
                <h2>Player details</h2>
              </div>
            </div>

            <div className="form-grid">
              <label>
                Player ID
                <input name="playerId" required placeholder="Your Blood Strike ID" />
              </label>
              <label>
                Discord Username
                <input name="discordUser" required placeholder="name#0000 or @name" />
              </label>
              <label>
                Full Name
                <input name="fullName" required placeholder="Your full name" />
              </label>
              <label>
                Age
                <input name="age" required min="13" type="number" placeholder="16" />
              </label>
              <label>
                Current Rank
                <select name="rank" required defaultValue="">
                  <option value="" disabled>
                    Select competitive rank
                  </option>
                  <option value="Legendary">Legendary</option>
                  <option value="Mythic">Mythic</option>
                </select>
              </label>
              <label>
                Account Level
                <input name="level" required min="40" type="number" placeholder="40+" />
              </label>
            </div>

            <label className="message-field">
              Why do you want to join DNA?
              <textarea
                name="message"
                required
                rows={4}
                placeholder="Tell us about your playstyle, activity, and team experience."
              />
            </label>
          </section>

          <button className="primary-action form-submit" type="submit" disabled={!modalAccepted}>
            <Send size={18} aria-hidden="true" />
            Submit Join Request
          </button>

          {!modalAccepted && (
            <p className="form-note">
              Confirm the DNA entry check before joining.
            </p>
          )}

          <p className="help-note">
            Need help? Contact the Leader on Discord: <strong>@sasoukixgaming</strong>
          </p>

          {submitted && (
            <p className="success-note">
              Join request ready. Send these details to DNA staff on Discord for review.
            </p>
          )}
        </form>
      </section>
    </main>
  );
}
