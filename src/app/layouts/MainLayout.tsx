import type { ReactNode } from 'react';
import Preloader from '../../components/motion/Preloader';
import ScrollProgressBar from '../../components/motion/ScrollProgressBar';
import Navbar from './Navbar';
import Footer from './Footer';
import ScrollToTop from './ScrollToTop';

interface MainLayoutProps {
  onOpenAppModal: (contextNote?: string) => void;
  children: ReactNode;
}

export default function MainLayout({ onOpenAppModal, children }: MainLayoutProps) {
  return (
    <div className="relative min-h-screen bg-[#09080C] text-[#F4F2F8]">
      <Preloader />
      <ScrollProgressBar />
      <ScrollToTop />
      <Navbar onOpenAppModal={onOpenAppModal} />
      {children}
      <Footer />
    </div>
  );
}
