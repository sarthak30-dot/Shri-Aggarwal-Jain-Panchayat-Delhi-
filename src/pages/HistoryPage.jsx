import { Link } from 'react-router-dom';
import HistoryHero from '../components/history/HistoryHero';
import HistoryNav from '../components/history/HistoryNav';
import StorylineSection from '../components/history/StorylineSection';
import ArchitectureComparison from '../components/history/ArchitectureComparison';
import CraftsmanshipSection from '../components/history/CraftsmanshipSection';
import ChronologicalSpine from '../components/history/ChronologicalSpine';
import HeritageMapSection from '../components/history/HeritageMapSection';
import { PANCHAYAT } from '../lib/institution';

// The Navbar and Footer wrap every route. The masthead is sticky rather than
// fixed, so this page needs no top padding to clear it.
export default function HistoryPage() {
  return (
    <div>
      <HistoryHero />
      <HistoryNav />

      {/* Each chapter is anchored for the nav above. scroll-margin-top is set
          in CSS so a jump does not land under the sticky masthead. */}
      <div id="storyline"     className="chapter-anchor"><StorylineSection /></div>
      <div id="architecture"  className="chapter-anchor"><ArchitectureComparison /></div>
      <div id="craftsmanship" className="chapter-anchor"><CraftsmanshipSection /></div>
      <div id="timeline"      className="chapter-anchor"><ChronologicalSpine /></div>
      <div id="heritage-map"  className="chapter-anchor"><HeritageMapSection /></div>

      <section className="section section--sand chronicle-end">
        <div className="container-heritage">
          <div className="sec-head">
            <span className="label-caps">दर्शन · Visit</span>
            <h2 className="deva">बारहों मंदिरों के दर्शन कीजिए</h2>
            <p>
              Explore the complete directory of the twelve temples held by{' '}
              {PANCHAYAT.nameEn}, Old Delhi.
            </p>
          </div>
          <Link to="/temples" className="btn-saffron">
            <span className="deva">सभी मंदिर देखें</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
