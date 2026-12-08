import React, { useState } from 'react';
import { dharamshalaPlaces } from '../data/dharamshala';
import DharamshalaBookingModal from '../components/DharamshalaBookingModal';
import { MapPinIcon, BedIcon, CheckCircleIcon } from '../components/icons';

export default function DharamshaalaPage() {
  const [bookingPropertyId, setBookingPropertyId] = useState(null);

  return (
    <div style={{ paddingTop: '90px', minHeight: '100vh' }}>

      {/* Header */}
      <div style={{ padding: '5rem 0 4rem', backgroundColor: 'hsl(var(--charcoal))', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 70% 50%, hsla(28,90%,18%,0.4) 0%, transparent 60%)', pointerEvents: 'none' }} />
        <div className="container-heritage" style={{ position: 'relative', zIndex: 1 }}>
          <span style={{ fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.3em', textTransform: 'uppercase', color: 'hsl(var(--saffron))', display: 'block', marginBottom: '0.75rem' }}>
            Pilgrim Services
          </span>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 3.25rem)', color: 'hsl(var(--ivory))', lineHeight: 1.1, marginBottom: '1.25rem' }}>
            Dharamshalas &<br />
            <span className="text-gradient-gold">Rest Houses</span>
          </h1>
          <p style={{ maxWidth: '600px', fontSize: '1rem', color: 'rgba(255,255,255,0.7)', lineHeight: 1.7 }}>
            From Delhi to Mahaveerji, the Panchayat maintains a network of rest houses, community halls, and spiritual retreats — ensuring every devotee has a home away from home.
          </p>
        </div>
      </div>

      {/* Cards */}
      <section style={{ padding: '5rem 0 7rem', backgroundColor: '#fff' }}>
        <div className="container-heritage">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {dharamshalaPlaces.map((place) => {
              const isInquiry = place.bookingMode === 'visit_inquiry';
              return (
                <div key={place.id} className="heritage-card" style={{ padding: '2rem', overflow: 'hidden' }}>
                  <div className="dharamshala-card-grid" style={{ display: 'grid', gridTemplateColumns: '5fr 7fr', gap: '2.5rem', alignItems: 'stretch' }}>

                    {/* Left column: identity up top, booking CTA pinned to the bottom */}
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                      <div>
                        <span style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#B8860B', backgroundColor: 'rgba(184,134,11,0.08)', border: '1px solid rgba(184,134,11,0.2)', borderRadius: '4px', padding: '0.2rem 0.55rem' }}>
                          {place.location}
                        </span>
                        <h2 style={{ fontSize: '1.3rem', color: 'hsl(var(--charcoal))', margin: '0.6rem 0 0.2rem', lineHeight: 1.25 }}>
                          {place.name}
                        </h2>
                        <p style={{ fontSize: '0.85rem', color: '#777', fontStyle: 'italic', margin: '0 0 0.6rem' }}>
                          {place.nameHindi}
                        </p>
                        <p style={{ fontSize: '0.85rem', fontStyle: 'italic', color: '#B8860B', fontWeight: 500, margin: '0 0 0.75rem' }}>
                          "{place.tagline}"
                        </p>
                        <p style={{ fontSize: '0.88rem', color: '#444', lineHeight: 1.6, margin: '0 0 1.1rem' }}>
                          {place.desc}
                        </p>

                        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', marginBottom: '0.9rem' }}>
                          <MapPinIcon size={14} />
                          <span style={{ fontSize: '0.8rem', color: '#666' }}>{place.nearestLandmarkOrMetro}</span>
                        </div>

                        {place.roomTypes.length > 0 && (
                          <div style={{ marginBottom: '0.9rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.45rem' }}>
                              <BedIcon size={15} />
                              <span style={{ fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#999' }}>Room Categories</span>
                            </div>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '0.4rem' }}>
                              {place.roomTypes.map((r) => (
                                <span key={r.label} className="dh-chip">{r.label}</span>
                              ))}
                            </div>
                            <p style={{ fontSize: '0.74rem', color: '#9a9a9a', fontStyle: 'italic', margin: 0 }}>
                              {place.roomTypes[0].sahyogRashiNote}
                            </p>
                          </div>
                        )}

                        <div className={`dh-bhojanshala-pill ${place.bhojanshala.available ? 'dh-bhojanshala-pill--yes' : 'dh-bhojanshala-pill--no'}`}>
                          <span>{place.bhojanshala.available ? 'Bhojanshala' : 'No Bhojanshala'} · {place.bhojanshala.note}</span>
                        </div>
                      </div>

                      {/* Booking CTA — light cream footer strip, not a dark box */}
                      <div className="dh-cta-strip">
                        <button
                          type="button"
                          className="btn-saffron"
                          style={{ boxShadow: 'none', fontSize: '0.78rem', padding: '0.65rem 1.4rem' }}
                          onClick={() => setBookingPropertyId(place.id)}
                        >
                          {isInquiry ? 'Inquire About Visit' : 'Request Booking'}
                        </button>
                        <p className="dh-cta-helper">Confirmed by Panchayat Office · No instant payment</p>
                      </div>
                    </div>

                    {/* Right column: facilities + house rules */}
                    <div className="dh-right-col" style={{ display: 'flex', flexDirection: 'column', gap: '1.4rem' }}>
                      <div>
                        <h4 style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#B8860B', marginBottom: '0.75rem' }}>
                          Facilities
                        </h4>
                        <div className="dh-facility-grid">
                          {place.facilities.map((f, i) => (
                            <div key={i} className="dh-facility-item">
                              <CheckCircleIcon size={14} />
                              <span>{f}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#B8860B', marginBottom: '0.75rem' }}>
                          Dharmashala Maryada
                        </h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                          {place.houseRules.map((rule, i) => (
                            <div key={i} style={{ display: 'flex', gap: '0.6rem', alignItems: 'flex-start' }}>
                              <div style={{ width: '5px', height: '5px', borderRadius: '50%', backgroundColor: 'hsl(var(--saffron))', marginTop: '0.45rem', flexShrink: 0 }} />
                              <span style={{ fontSize: '0.84rem', color: '#444', lineHeight: 1.5 }}>{rule}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {bookingPropertyId && (
        <DharamshalaBookingModal
          propertyId={bookingPropertyId}
          onClose={() => setBookingPropertyId(null)}
        />
      )}
    </div>
  );
}
