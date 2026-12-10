import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import imgBirdsHospital from '../assets/birds_hospital_web.jpg';
import imgBirdsHospitalHeader from '../assets/birds_hospital_2_web.jpg';
import { panchayatConfig } from '../lib/panchayat-config';
import {
  HeartPulseIcon,
  AmbulanceIcon,
  StethoscopeIcon,
  FeatherIcon,
  PhoneIcon,
  MapPinIcon,
  ChevronDownIcon,
  LeafIcon,
  DoveIcon,
  AlertIcon,
} from '../components/icons';

// The Birds Hospital operates on the Lal Mandir premises (opposite Red
// Fort) — the same verified Google Maps location already used for Lal
// Mandir's own "Open in Google Maps" link in data/temples.js, reused here
// rather than guessing a separate pin for the same building.
const LAL_MANDIR_MAPS_URL = 'https://maps.google.com/maps?cid=15425595577222312313';

const stats = [
  { number: '~16,000', label: 'Birds Treated Every Year' },
  { number: '4.5 Lakh+', label: 'Birds Treated Since 1929' },
  { number: '24 / 7', label: 'Open Every Single Day' },
  { number: '₹ 0', label: 'Cost to Any Bird, Ever' },
];

const services = [
  {
    Icon: HeartPulseIcon,
    title: 'Avian ICU, Species-Separated',
    desc: 'Dedicated intensive-care wards kept separate by species — raptors, parrots, pigeons, and sparrows each recover without the added stress of sharing space with one another.',
  },
  {
    Icon: AmbulanceIcon,
    title: 'Bird Ambulance',
    desc: 'A rescue ambulance service responding to injured-bird calls across Delhi — the only one of its kind in the country.',
  },
  {
    Icon: StethoscopeIcon,
    title: 'Surgery & Diagnostics',
    desc: 'X-ray, blood work, and surgical procedures performed by trained veterinarians and Jain volunteers around the clock.',
  },
  {
    Icon: FeatherIcon,
    title: 'Weekly Rooftop Release',
    desc: 'Every Saturday, a section of the roof opens and healed birds fly free — never caged again, and never returned to an owner.',
  },
];

const firstAidSteps = [
  {
    title: 'Immediate Safety',
    body: 'Gently place the bird in a ventilated cardboard box lined with a soft cloth, then keep it in a quiet, dark spot. Darkness calms an injured bird and reduces stress until it can be brought in.',
  },
  {
    title: 'Kite-String (Manjha) Injuries',
    body: "Do not try to pull tightly wrapped thread from the wings or neck yourself — it can tear tissue further. Bring the bird to us immediately with the string still in place and let our vets remove it safely.",
  },
  {
    title: 'Summer Heatstroke / Dehydration',
    body: 'Keep the bird in the shade and offer a shallow cap of clean water nearby so it can drink if it chooses. Never force water into its beak — this can cause choking.',
  },
  {
    title: 'Transport to Chandni Chowk',
    body: "Chandni Chowk's main road is closed to motor vehicles from 9:00 AM to 9:00 PM — plan to walk, or use a cycle/e-rickshaw. The nearest drop-off point is on Netaji Subhash Marg, opposite the Red Fort.",
  },
];

const sevaCards = [
  {
    slug: 'grain-dana',
    title: 'Sponsor 1 Day of Grain (Dana)',
    desc: "Fund a full day's vegetarian feed — grains, seeds, fruits, and vegetables — for every bird currently in care.",
  },
  {
    slug: 'icu-medicines',
    title: 'Sponsor ICU Medicines',
    desc: 'Help stock medicines and supplies for the avian ICU, where the most critically injured birds are treated.',
  },
  {
    slug: 'ambulance-operations',
    title: 'Support Bird Ambulance Operations',
    desc: 'Fund fuel and upkeep for the rescue ambulance that responds to injured-bird calls across Delhi.',
  },
];

function FirstAidAccordion() {
  const [openIndex, setOpenIndex] = useState(0);
  return (
    <div>
      {firstAidSteps.map((step, i) => {
        const open = openIndex === i;
        return (
          <div key={step.title} className="faq-item">
            <button
              type="button"
              className="faq-trigger"
              onClick={() => setOpenIndex(open ? -1 : i)}
              aria-expanded={open}
            >
              <span className="faq-trigger__num">{i + 1}</span>
              <span className="faq-trigger__title">{step.title}</span>
              <span className={`faq-trigger__chevron${open ? ' faq-trigger__chevron--open' : ''}`}>
                <ChevronDownIcon size={18} />
              </span>
            </button>
            <div className={`faq-panel${open ? ' faq-panel--open' : ''}`}>
              <p className="faq-panel__inner">{step.body}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function BirdsHospitalPage() {
  return (
    <div style={{ paddingTop: '90px', minHeight: '100vh' }}>

      {/* Hero — real hospital photo full-bleed with a left-to-right scrim
          (not a flat overlay) so the building stays visible on the right,
          behind the emergency card. Timings/helpline info that used to sit
          in a separate full-width bar below now lives in that card instead. */}
      <div style={{ position: 'relative', overflow: 'hidden', backgroundColor: 'hsl(var(--charcoal))' }}>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `url(${imgBirdsHospitalHeader})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center 65%',
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to right, rgba(26,20,16,0.9) 0%, rgba(26,20,16,0.6) 50%, rgba(26,20,16,0.25) 100%)',
            pointerEvents: 'none',
          }}
        />
        <div className="container-heritage bh-hero-grid" style={{ position: 'relative', zIndex: 1, padding: '3.5rem 0 4.5rem' }}>
          <div className="bh-hero-left">
            <span style={{ fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.35em', textTransform: 'uppercase', color: 'hsl(var(--saffron))', display: 'block', marginBottom: '1rem' }}>
              ✦ Est. 1929 · Chandni Chowk, Old Delhi
            </span>
            <h1 style={{ fontFamily: 'var(--font-display)', textTransform: 'uppercase', fontSize: 'clamp(1.9rem, 3.6vw, 3.25rem)', color: 'hsl(var(--ivory))', lineHeight: 1.15, marginBottom: '1.1rem' }}>
              Jain Charitable <span className="text-gradient-gold">Birds Hospital</span>
            </h1>
            <p style={{ maxWidth: '520px', fontSize: '1rem', color: 'rgba(255,255,255,0.75)', lineHeight: 1.6, marginBottom: '1.75rem' }}>
              The world's oldest dedicated avian hospital — built on <em style={{ color: '#FFD27A', fontStyle: 'normal' }}>"Live and let live."</em>
            </p>
            <div style={{ display: 'flex', gap: '0.9rem', flexWrap: 'wrap' }}>
              <a
                className="btn-saffron"
                style={{ gap: '0.5rem', boxShadow: 'none' }}
                href={panchayatConfig.birdsHospitalHelpline ? `tel:${panchayatConfig.birdsHospitalHelpline}` : '#bh-emergency-card'}
              >
                <PhoneIcon size={16} color="#fff" />
                Emergency Helpline
              </a>
              <a
                className="btn-outline"
                style={{ gap: '0.5rem' }}
                href={LAL_MANDIR_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MapPinIcon size={15} />
                Get Directions
              </a>
            </div>
          </div>

          <div className="bh-hero-right">
            <div id="bh-emergency-card" className="bh-hero-card">
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', marginBottom: '0.6rem' }}>
                  <span className="bh-hero-badge-open">Open 24/7</span>
                  <span style={{ fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)' }}>
                    Emergency Bird Drop-Off
                  </span>
                </div>
                {panchayatConfig.birdsHospitalHelpline ? (
                  <a href={`tel:${panchayatConfig.birdsHospitalHelpline}`} style={{ display: 'block', fontSize: '1.35rem', fontWeight: 700, color: '#fff', textDecoration: 'none', marginBottom: '0.3rem' }}>
                    {panchayatConfig.birdsHospitalHelpline}
                  </a>
                ) : (
                  <p style={{ fontSize: '0.82rem', fontStyle: 'italic', color: 'rgba(255,255,255,0.65)', lineHeight: 1.5, marginBottom: '0.3rem' }}>
                    Confirming updated helpline — bring injured birds directly to the Lal Mandir gate.
                  </p>
                )}
                <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.55)' }}>Lal Mandir Gate, Opp. Red Fort</p>
              </div>

              <div className="bh-hero-card__row">
                <p style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.8)', lineHeight: 1.55 }}>
                  <strong style={{ color: '#FFD27A', fontWeight: 600 }}>Daytime Ward Visits</strong> · Confirm exact timing at Panchayat office
                </p>
              </div>

              <div className="bh-hero-card__row bh-hero-stats">
                <div className="bh-hero-stat">
                  <span>Since 1929</span>
                </div>
                <div className="bh-hero-stat">
                  <span>100% Free Care</span>
                </div>
                <div className="bh-hero-stat">
                  <span>24/7 Intake</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div style={{ backgroundColor: '#FAF5EF', padding: '3.5rem 0', borderBottom: '1px solid rgba(184,134,11,0.12)' }}>
        <div className="container-heritage">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1.5rem' }}>
            {stats.map((s) => (
              <div key={s.label} style={{ textAlign: 'center', padding: '1.75rem 1rem' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 3vw, 2.75rem)', fontWeight: 700, color: 'hsl(var(--saffron))', lineHeight: 1, marginBottom: '0.5rem' }}>
                  {s.number}
                </div>
                <div style={{ fontSize: '0.82rem', color: '#777', letterSpacing: '0.02em', lineHeight: 1.4 }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Story */}
      <section style={{ padding: '6rem 0', backgroundColor: '#fff' }}>
        <div className="container-heritage">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'center' }} className="hospital-grid">
            <div>
              <span style={{ fontSize: '0.78rem', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#B8860B', display: 'block', marginBottom: '1rem' }}>
                The Story
              </span>
              <h2 style={{ fontSize: 'clamp(1.6rem, 2.5vw, 2.25rem)', color: 'hsl(var(--charcoal))', marginBottom: '1.5rem', lineHeight: 1.2 }}>
                A house in Kinari Bazaar that became a miracle
              </h2>
              <p style={{ fontSize: '1rem', color: '#444', lineHeight: 1.8, marginBottom: '1.25rem' }}>
                In 1929, members of Delhi's Jain community converted a small house in Kinari Bazaar into a free hospital for birds. The idea was simple and radical: Mahavir's teaching of Ahimsa — non-violence — applied to every living being, not just humans.
              </p>
              <p style={{ fontSize: '1rem', color: '#444', lineHeight: 1.8, marginBottom: '1.25rem' }}>
                Nearly a century later, the hospital has treated over <strong>4.5 lakh birds</strong>. It treats pigeons, parrots, hawks, eagles, owls, and sparrows. It has an X-ray machine. It performs surgery. It has an ICU. It runs a rescue ambulance. And it has charged nothing — not once, not ever — in 95 years of operation.
              </p>
              <p style={{ fontSize: '1rem', color: '#444', lineHeight: 1.8 }}>
                The hospital is open 24 hours, 365 days a year, run by a combination of qualified veterinarians and Jain volunteers. It is the only institution of its kind in the world.
              </p>
            </div>
            <div style={{ borderRadius: '10px', overflow: 'hidden', height: '400px', boxShadow: '0 20px 60px -15px rgba(0,0,0,0.2)' }}>
              <img src={imgBirdsHospital} alt="Jain Charitable Birds Hospital" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          </div>
        </div>
      </section>

      {/* Found an Injured Bird? — First-Aid & Intake Guide */}
      <section style={{ padding: '5rem 0', backgroundColor: '#FAF5EF', borderTop: '1px solid rgba(184,134,11,0.12)' }}>
        <div className="container-heritage">
          <div style={{ maxWidth: '720px', margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
              <span style={{ fontSize: '0.78rem', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#B8860B', display: 'block', marginBottom: '0.6rem' }}>
                First-Aid & Intake Guide
              </span>
              <h2 style={{ fontSize: 'clamp(1.6rem, 2.5vw, 2.25rem)', color: 'hsl(var(--charcoal))' }}>Found an Injured Bird?</h2>
              <p style={{ fontSize: '0.92rem', color: '#666', marginTop: '0.75rem' }}>Tap each step below.</p>
            </div>
            <FirstAidAccordion />
          </div>
        </div>
      </section>

      {/* Ahimsa & Abhay Daan Principles */}
      <section style={{ padding: '6rem 0', backgroundColor: '#fff' }}>
        <div className="container-heritage">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <span style={{ fontSize: '0.78rem', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#B8860B', display: 'block', marginBottom: '0.6rem' }}>
              Guiding Principles
            </span>
            <h2 style={{ fontSize: 'clamp(1.6rem, 2.5vw, 2.25rem)', color: 'hsl(var(--charcoal))' }}>Ahimsa & Abhay Daan</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginBottom: '2rem' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.75rem' }}>
                <LeafIcon size={22} />
                <h3 style={{ fontSize: '1.05rem', color: 'hsl(var(--charcoal))' }}>100% Vegetarian Nutrition</h3>
              </div>
              <p style={{ fontSize: '0.92rem', color: '#444', lineHeight: 1.75 }}>
                In accordance with Jain Ahimsa — non-violence toward all living beings — every bird in our care receives strictly vegetarian nutrition: grains, seeds, fruits, and vegetables. The hospital does not, and will not, feed meat of any kind.
              </p>
            </div>

            <div className="callout callout--raptor">
              <span className="callout__icon"><AlertIcon /></span>
              <div>
                <p className="callout__title">Found a Bird of Prey? (Kites, Eagles, Owls)</p>
                <p className="callout__text">
                  Our kitchen is strictly vegetarian and cannot provide the carnivorous diet these species need to recover. Please don't lose critical time here —{' '}
                  {panchayatConfig.raptorPartnerHelpline ? (
                    <a href={`tel:${panchayatConfig.raptorPartnerHelpline}`}>call our wildlife rescue partner at {panchayatConfig.raptorPartnerHelpline}</a>
                  ) : (
                    'contact a specialized wildlife rescue organization in your area immediately'
                  )}
                  .
                </p>
              </div>
            </div>
          </div>

          <div className="callout callout--abhaydaan" style={{ marginBottom: '2.5rem' }}>
            <span className="callout__icon"><DoveIcon /></span>
            <div>
              <p className="callout__title">The Vow of Freedom — Abhay Daan</p>
              <p className="callout__text">
                Once a bird has healed, it is released free from the hospital's rooftop terrace — never returned to a cage, and never handed back to an owner. Granting a living being its freedom, Abhay Daan, is a core expression of Jain compassion.
              </p>
            </div>
          </div>

          <div>
            <h3 style={{ fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#B8860B', marginBottom: '1rem' }}>
              Sanctuary Etiquette
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {[
                'No leather items — belts, wallets, bags — inside the temple/hospital complex',
                'Remove footwear where marked',
                'No flash photography near ICU wards — sudden light distresses recovering birds',
              ].map((rule) => (
                <div key={rule} style={{ display: 'flex', gap: '0.65rem', alignItems: 'flex-start' }}>
                  <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'hsl(var(--saffron))', marginTop: '0.5rem', flexShrink: 0 }} />
                  <p style={{ fontSize: '0.9rem', color: '#444', lineHeight: 1.6 }}>{rule}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section style={{ padding: '5rem 0 6rem', backgroundColor: '#FAF5EF' }}>
        <div className="container-heritage">
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <span style={{ fontSize: '0.78rem', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#B8860B', display: 'block', marginBottom: '0.6rem' }}>
              What We Do
            </span>
            <h2 style={{ fontSize: 'clamp(1.6rem, 2.5vw, 2.25rem)', color: 'hsl(var(--charcoal))' }}>Services</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.75rem' }}>
            {services.map((s) => (
              <div key={s.title} className="heritage-card" style={{ padding: '2.25rem 2rem', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                <s.Icon size={30} />
                <h3 style={{ fontSize: '1.1rem', color: 'hsl(var(--charcoal))' }}>{s.title}</h3>
                <p style={{ fontSize: '0.88rem', color: '#555', lineHeight: 1.65 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Support Jeev Daya Seva */}
      <section style={{ padding: '5rem 0 7rem', backgroundColor: '#fff' }}>
        <div className="container-heritage">
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <span style={{ fontSize: '0.78rem', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#B8860B', display: 'block', marginBottom: '0.6rem' }}>
              Jeev Daya — Compassion for Living Beings
            </span>
            <h2 style={{ fontSize: 'clamp(1.6rem, 2.5vw, 2.25rem)', color: 'hsl(var(--charcoal))' }}>Support Jeev Daya Seva</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.75rem' }}>
            {sevaCards.map((c) => (
              <Link
                key={c.slug}
                to={`/donate?cause=birds-hospital&seva=${c.slug}`}
                className="heritage-card seva-card"
                style={{ padding: '2.25rem 2rem' }}
              >
                <h3 style={{ fontSize: '1.05rem', color: 'hsl(var(--charcoal))', marginBottom: '0.6rem' }}>{c.title}</h3>
                <p style={{ fontSize: '0.88rem', color: '#555', lineHeight: 1.65 }}>{c.desc}</p>
                <div className="seva-card__cta">Contribute →</div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
