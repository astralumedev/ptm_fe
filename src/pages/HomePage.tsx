import NavigationBar from '../app/components/NavigationBar';
import HeaderSection from '../app/components/HeaderSection';
import Footer from '../app/components/Footer';
import FeaturedStoresSection from '@/app/components/FeaturedStoresSection';
import QFXSection from '@/app/components/QFXSection';
import DineSection from '@/app/components/DineSection';
import PlanYourVisitSection from '@/app/components/PlanYourVisitSection';

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-[#FAF7F2] text-[#1A1715] flex flex-col">
      <NavigationBar variant="light" />
      <main className="flex-1">
        <HeaderSection />
        <FeaturedStoresSection />
        <DineSection />
        <QFXSection />
        <PlanYourVisitSection />
      </main>
      <Footer />
    </div>
  );
}
