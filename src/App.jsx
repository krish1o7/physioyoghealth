import { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ServicesSection from './components/ServicesSection';
import ProcessAndPricing from './components/ProcessAndPricing';
import TeamAreasReviews from './components/TeamAreasReviews';
import BookingAndFaq from './components/BookingAndFaq';
import Footer from './components/Footer';
import BookingAssistant from './components/BookingAssistant';
import { QUICK_CONDITIONS } from './data/physioData';

export default function App() {
  const [selectedCondition, setSelectedCondition] = useState(QUICK_CONDITIONS[0]);
  const [bookingPrefill, setBookingPrefill] = useState({
    condition: QUICK_CONDITIONS[0],
    area: '',
    visitType: 'Home Visit — Standard Plan (₹999/session)',
    planOrPreference: '',
  });

  const scrollToBooking = () => {
    const el = document.getElementById('book');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleBookClick = (visitType = 'Home Visit — Standard Plan (₹999/session)') => {
    setBookingPrefill((prev) => ({
      ...prev,
      visitType,
    }));
    scrollToBooking();
  };

  const handleSelectCondition = (cond) => {
    setSelectedCondition(cond);
    setBookingPrefill((prev) => ({
      ...prev,
      condition: cond,
    }));
    scrollToBooking();
  };

  const handleSelectServiceForBooking = (serviceTitle) => {
    setBookingPrefill((prev) => ({
      ...prev,
      planOrPreference: `Concern Focus: ${serviceTitle}`,
    }));
    scrollToBooking();
  };

  const handleSelectPlan = (planLabel, isDirectVisitType = false) => {
    setBookingPrefill((prev) => ({
      ...prev,
      visitType: isDirectVisitType
        ? planLabel
        : planLabel.includes('Advanced')
          ? 'Home Visit — Advanced Plan (₹1,299/session)'
          : planLabel.includes('Premium')
            ? 'Home Visit — Premium Plan (₹1,699/session)'
            : 'Home Visit — Standard Plan (₹999/session)',
      planOrPreference: planLabel,
    }));
    scrollToBooking();
  };

  const handleRequestTier = (tierLabel) => {
    setBookingPrefill((prev) => ({
      ...prev,
      planOrPreference: `Requested Tier: ${tierLabel}`,
    }));
    scrollToBooking();
  };

  const handleSelectArea = (areaLabel) => {
    setBookingPrefill((prev) => ({
      ...prev,
      area: areaLabel,
    }));
    scrollToBooking();
  };

  const handleApplyAssistantSuggestion = ({ visitType, condition }) => {
    if (condition) {
      setSelectedCondition(condition);
    }
    setBookingPrefill((prev) => ({
      ...prev,
      visitType: visitType || prev.visitType,
      condition: condition || prev.condition,
    }));
    scrollToBooking();
  };

  return (
    <div className="app-shell">
      <Navbar onBookClick={handleBookClick} />
      <main>
        <HeroSection
          selectedCondition={selectedCondition}
          onSelectCondition={handleSelectCondition}
          onBookClick={handleBookClick}
        />
        <ServicesSection onSelectServiceForBooking={handleSelectServiceForBooking} />
        <ProcessAndPricing onSelectPlan={handleSelectPlan} />
        <TeamAreasReviews
          onRequestTier={handleRequestTier}
          onSelectArea={handleSelectArea}
        />
        <BookingAndFaq prefill={bookingPrefill} />
      </main>
      <Footer
        onBookClick={handleBookClick}
        onOpenAssistant={() => {
          const btn = document.querySelector('.floating-assistant-btn');
          if (btn) btn.click();
        }}
      />
      <BookingAssistant onApplySuggestion={handleApplyAssistantSuggestion} />
    </div>
  );
}
