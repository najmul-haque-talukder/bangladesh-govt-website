import React from 'react';
import { PortalProvider, usePortal } from './context/PortalContext';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MyGovDashboard } from './components/MyGovDashboard';
import { ServicesHub } from './components/ServicesHub';
import { ServiceDetailPage } from './components/ServiceDetailPage';
import { MyGovInnerPage } from './components/MyGovInnerPage';
import {
  ServicesInnerPage,
  MapInnerPage,
  JobsInnerPage,
  BudgetInnerPage,
  EmergencyInnerPage,
} from './components/InnerPages';
import { LifeEventAndAI } from './components/LifeEventAndAI';
import { GisAndForms } from './components/GisAndForms';
import { PaymentsBusinessJobs } from './components/PaymentsBusinessJobs';
import { EmergencyAndGRS } from './components/EmergencyAndGRS';
import { TransparencyOpenData } from './components/TransparencyOpenData';
import { SectorsAndTourism } from './components/SectorsAndTourism';
import { Footer } from './components/Footer';
import { CommandPalette } from './components/CommandPalette';
import { AccessibilityDrawer } from './components/AccessibilityDrawer';
import { PortalChrome } from './components/PortalChrome';
import { WelcomePopup } from './components/WelcomePopup';

const PortalShell: React.FC = () => {
  const { activePage, innerServiceId } = usePortal();

  const renderMain = () => {
    switch (activePage) {
      case 'mygov':
        return <MyGovInnerPage />;
      case 'services':
        return <ServicesInnerPage />;
      case 'map':
        return <MapInnerPage />;
      case 'jobs':
        return <JobsInnerPage />;
      case 'budget':
        return <BudgetInnerPage />;
      case 'emergency':
        return <EmergencyInnerPage />;
      case 'service':
        return innerServiceId ? <ServiceDetailPage serviceId={innerServiceId} /> : <ServicesInnerPage />;
      default:
        return (
          <>
            <HeroSection />
            <MyGovDashboard />
            <ServicesHub />
            <LifeEventAndAI />
            <GisAndForms />
            <PaymentsBusinessJobs />
            <EmergencyAndGRS />
            <TransparencyOpenData />
            <SectorsAndTourism />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-bd-surface text-bd-text pb-16 md:pb-20">
      <Header />
      <main id="main-content">{renderMain()}</main>
      <Footer />
      <PortalChrome />
      <WelcomePopup />
      <CommandPalette />
      <AccessibilityDrawer />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <PortalProvider>
      <PortalShell />
    </PortalProvider>
  );
};

export default App;
