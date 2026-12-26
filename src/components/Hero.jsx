import HeroCanvas from './HeroCanvas';
import heroTempleImage from '../assets/hero_lal_mandir_web.jpg';

// The photograph is the hero. It carries one short line, set low so the
// shikharas stay clear; Temples and Donate are in the header.
const Hero = () => {
  return (
    <section
      style={{
        position: 'relative',
        // Exactly one screen, header included, so the whole picture and the
        // line under it are seen without scrolling.
        height: '100svh',
        minHeight: '480px',
        overflow: 'hidden',
        backgroundColor: 'hsl(var(--charcoal))',
      }}
    >
      {/* Sits below the fixed 90px header */}
      <div style={{ position: 'absolute', top: '90px', left: 0, right: 0, bottom: 0, overflow: 'hidden' }}>
        <img
          src={heroTempleImage}
          alt="Shri Digambar Jain Lal Mandir, Chandni Chowk"
          className="animate-ken-burns"
          style={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover', objectPosition: '44% 25%' }}
        />
      </div>

      {/* Darkens only the foot of the picture, behind the line of text */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to bottom, transparent 58%, rgba(23,27,33,0.8) 100%)',
          zIndex: 2,
        }}
      />

      <HeroCanvas />

      <div
        className="container-heritage hero-line"
        style={{ position: 'absolute', left: 0, right: 0, zIndex: 3, textAlign: 'center' }}
      >
        <h1
          className="animate-fade-in-up"
          style={{
            fontSize: 'clamp(2rem, 4.5vw, 4rem)',
            lineHeight: 1.15,
            margin: 0,
            textShadow: '0 4px 30px rgba(0,0,0,0.85), 0 2px 4px rgba(0,0,0,0.7)',
            color: '#FFF7E6',
          }}
        >
          Historical Temples of Delhi
        </h1>
      </div>
    </section>
  );
};

export default Hero;
