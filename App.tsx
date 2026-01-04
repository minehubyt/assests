
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ref, onValue, push, set } from 'firebase/database';
import { db } from './services/firebase';
import Header from './components/Header';
import Hero from './components/Hero';
import RevealVideoSection from './components/RevealVideoSection';
import FeaturedContent from './components/FeaturedContent';
import ServicesSection from './components/ServicesSection';
import CareerSlideshow from './components/CareerSlideshow';
import Footer from './components/Footer';
import AIAssistant from './components/AIAssistant';
import LegalPage from './pages/LegalPage';
import PurposeValuesPage from './pages/PurposeValuesPage';
import ContactUsPage from './pages/ContactUsPage';
import RFPPage from './pages/RFPPage';
import AboutPage from './pages/AboutPage';
import InsightsPage from './pages/InsightsPage';
import InsightPostPage from './pages/InsightPostPage';
import OfficesPage from './pages/OfficesPage';
import OfficeDetailPage from './pages/OfficeDetailPage';
import ReportsPage from './pages/ReportsPage';
import ArticlesPage from './pages/ArticlesPage';
import PodcastsPage from './pages/PodcastsPage';
import CareersPage from './pages/CareersPage';
import ServicesOverviewPage from './pages/ServicesOverviewPage';
import AuditAssurancePage from './pages/AuditAssurancePage';
import TaxRegulatoryPage from './pages/TaxRegulatoryPage';
import RiskAdvisoryPage from './pages/RiskAdvisoryPage';
import DealAdvisoryPage from './pages/DealAdvisoryPage';
import ConsultingStrategyPage from './pages/ConsultingStrategyPage';
import LegalGovernancePage from './pages/LegalGovernancePage';
import ForensicDisputePage from './pages/ForensicDisputePage';
import ESGSustainabilityPage from './pages/ESGSustainabilityPage';
import CaseStudiesListingPage from './pages/CaseStudiesListingPage';
import AdminPortal from './pages/AdminPortal';
import { OFFICES } from './constants';
import { ArticleCard } from './types';

// Utility to generate URL-friendly slugs from titles
const generateSlug = (title: string): string => {
  if (!title) return 'untitled-insight';
  return title
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')     // Replace spaces with -
    .replace(/[^\w\-]+/g, '') // Remove all non-word chars
    .replace(/\-\-+/g, '-')   // Replace multiple - with single -
    .replace(/^-+/, '')       // Trim - from start
    .replace(/-+$/, '');      // Trim - from end
};

// Interface extension for internal app use
interface SlugArticleCard extends ArticleCard {
  slug?: string;
}

const App: React.FC = () => {
  const [view, setView] = useState<string>('home');
  const [activeSlug, setActiveSlug] = useState<string | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<SlugArticleCard | null>(null);
  const [selectedOfficeId, setSelectedOfficeId] = useState<string | null>(null);
  
  // Initialize with empty array to ensure ONLY Cloud data is shown
  const [insights, setInsights] = useState<SlugArticleCard[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Dynamic Data Synchronization & Slug Generation
  useEffect(() => {
    const dataRef = ref(db);
    const unsubscribe = onValue(dataRef, (snapshot) => {
      const val = snapshot.val() || {};
      let aggregated: SlugArticleCard[] = [];
      const collections = ['insights', 'blogs', 'podcasts', 'casestudies'];
      
      collections.forEach(col => {
        if (val[col]) {
          const items = Object.keys(val[col]).map(key => {
            const item = val[col][key];
            
            // ROBUST DESCRIPTION FALLBACK
            // 1. Use existing description
            // 2. Or try to find the first text block
            // 3. Or use a generic fallback
            let finalDescription = item.description;
            if (!finalDescription || finalDescription.trim() === '') {
              const textBlock = item.contentBlocks?.find((b: any) => b.type === 'text');
              if (textBlock && textBlock.content) {
                finalDescription = textBlock.content.substring(0, 160) + '...';
              } else {
                finalDescription = "Explore our latest strategic analysis and global perspectives on this evolving topic.";
              }
            }

            return {
              id: key,
              ...item,
              description: finalDescription
            };
          });
          aggregated = [...aggregated, ...items];
        }
      });

      // Strict Cloud Mode: No static fallbacks.
      const finalRaw = [...aggregated];
      
      // Sort newest first (Handle mixed string/number types safely)
      const sorted = finalRaw.sort((a, b) => {
        const dateA = new Date(a.created_at || 0).getTime();
        const dateB = new Date(b.created_at || 0).getTime();
        return dateB - dateA;
      });

      // Generate unique slugs (title -> title-1 -> title-2)
      const slugMap = new Map<string, number>();
      const processedInsights = sorted.map(item => {
        const baseSlug = generateSlug(item.title || 'untitled');
        let finalSlug = baseSlug;
        
        if (slugMap.has(baseSlug)) {
          const count = slugMap.get(baseSlug)! + 1;
          slugMap.set(baseSlug, count);
          finalSlug = `${baseSlug}-${count}`;
        } else {
          slugMap.set(baseSlug, 1);
        }
        
        return { ...item, slug: finalSlug };
      });

      setInsights(processedInsights);
      setIsLoading(false);
    });
    return () => unsubscribe();
  }, []);

  // Deep Link & Hash Router
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (!hash) {
        setView('home');
        setActiveSlug(null);
        return;
      }

      // Handle split paths for deep links like insight/the-future-of-ai
      const parts = hash.split('/');
      const baseView = parts[0];
      // Rejoin the rest in case slug has slashes
      const slug = parts.slice(1).join('/'); 
      
      setView(baseView);
      setActiveSlug(slug || null);
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange();
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Sync selected article when activeSlug or insights change
  useEffect(() => {
    if (activeSlug && insights.length > 0) {
      // Find article by slug
      const found = insights.find(i => i.slug === activeSlug);
      if (found) {
        setSelectedArticle(found);
      } else {
        // Fallback: try ID matching for backward compatibility
        const foundById = insights.find(i => i.id === activeSlug);
        if (foundById) setSelectedArticle(foundById);
      }
    } else {
      setSelectedArticle(null);
    }
  }, [activeSlug, insights]);

  // Scroll to Top on View Change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [view, activeSlug, selectedOfficeId]);

  const navigateTo = (path: string) => {
    const isInsideInsightsDomain = ['insights', 'reports', 'podcasts', 'articles', 'case-studies', 'insight', 'report', 'podcast', 'case-study'].includes(view);
    const isTargetingInsights = path.startsWith('insight') || path.startsWith('report') || path.startsWith('podcast') || path.startsWith('case-study') || path === 'insights';

    // Treat Insights as a separate entity - open in new tab if requested from standard site
    if (isTargetingInsights && !isInsideInsightsDomain) {
      const url = window.location.origin + window.location.pathname + '#' + path;
      window.open(url, '_blank');
      return;
    }
    
    window.location.hash = path;
  };

  const handleContactSubmit = async (formData: any) => {
    try {
      const contactRef = push(ref(db, 'contacts'));
      await set(contactRef, { ...formData, created_at: Date.now() });
    } catch (err) {
      console.error("[App] Contact persistence error:", err);
      throw err;
    }
  };

  const handleRFPSubmit = async (formData: any) => {
    try {
      const rfpRef = push(ref(db, 'rfps'));
      await set(rfpRef, { ...formData, created_at: Date.now(), status: 'new' });
    } catch (err) {
      console.error("[App] RFP persistence error:", err);
      throw err; 
    }
  };

  const renderView = () => {
    // Priority: Handle deep links for specific content types
    if (selectedArticle && ['insight', 'report', 'podcast', 'case-study', 'insight-post'].includes(view)) {
      return (
        <InsightPostPage 
          article={selectedArticle} 
          onBack={() => {
            if (view === 'insight') window.location.hash = 'insights';
            else if (view === 'report') window.location.hash = 'reports';
            else if (view === 'podcast') window.location.hash = 'podcasts';
            else if (view === 'case-study') window.location.hash = 'case-studies';
            else window.location.hash = 'insights';
          }} 
          onAuthorClick={() => {}} 
        />
      );
    }

    switch (view) {
      case 'legal': return <LegalPage />;
      case 'purpose-values': return <PurposeValuesPage />;
      case 'contact-us': return <ContactUsPage onSubmit={handleContactSubmit} />;
      case 'rfp': return <RFPPage onSubmit={handleRFPSubmit} />;
      case 'about': return <AboutPage />;
      case 'insights': return <InsightsPage items={insights} onArticleClick={(a) => navigateTo(`insight/${(a as SlugArticleCard).slug}`)} />;
      case 'offices': return <OfficesPage items={OFFICES} onOfficeSelect={(id) => { setSelectedOfficeId(id); setView('office-detail'); }} />;
      case 'office-detail': 
        return selectedOfficeId ? (
          <OfficeDetailPage officeId={selectedOfficeId} onBack={() => setView('offices')} />
        ) : (
          <OfficesPage items={OFFICES} onOfficeSelect={(id) => { setSelectedOfficeId(id); setView('office-detail'); }} />
        );
      case 'reports': return <ReportsPage items={insights.filter(i => i.category?.toLowerCase().includes('report'))} onReportClick={(r) => navigateTo(`report/${(r as SlugArticleCard).slug}`)} />;
      case 'articles': return <ArticlesPage items={insights.filter(i => !i.category?.toLowerCase().includes('podcast') && !i.category?.toLowerCase().includes('report'))} />;
      case 'podcasts': return <PodcastsPage items={insights.filter(i => i.category?.toLowerCase().includes('podcast'))} onPodcastClick={(p) => navigateTo(`podcast/${p.slug}`)} />;
      case 'case-studies': return <CaseStudiesListingPage items={insights.filter(i => i.category?.toLowerCase().includes('case study') || i.category?.toLowerCase().includes('success'))} onCaseClick={(id) => {
         const item = insights.find(i => i.id === id);
         if (item) navigateTo(`case-study/${item.slug}`);
      }} />;
      case 'careers': return <CareersPage />;
      case 'services': return <ServicesOverviewPage onServiceClick={navigateTo} />;
      case 'audit-assurance': return <AuditAssurancePage />;
      case 'tax-regulatory': return <TaxRegulatoryPage />;
      case 'risk-advisory': return <RiskAdvisoryPage />;
      case 'deal-advisory': return <DealAdvisoryPage />;
      case 'consulting-strategy': return <ConsultingStrategyPage />;
      case 'legal-governance': return <LegalGovernancePage />;
      case 'forensic-dispute': return <ForensicDisputePage />;
      case 'esg-sustainability': return <ESGSustainabilityPage />;
      case 'admin': return <AdminPortal onExit={() => setView('home')} />;
      case 'home':
      default:
        return (
          <>
            <Hero />
            <RevealVideoSection />
            <FeaturedContent 
              items={insights} 
              isLoading={isLoading} 
              onArticleClick={(a) => navigateTo(`insight/${(a as SlugArticleCard).slug}`)} 
              onNavigateToInsights={() => navigateTo('insights')} 
            />
            <ServicesSection onNavigateToContact={() => navigateTo('contact-us')} onServiceClick={navigateTo} />
            <CareerSlideshow onNavigateToCareers={() => navigateTo('careers')} />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-black font-sans selection:bg-[#86BC25] selection:text-white">
      <Header currentView={view} onLogoClick={() => navigateTo('home')} onLinkClick={navigateTo} />
      <main className="relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={view + (activeSlug || '') + (selectedOfficeId || '')}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            {renderView()}
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer onHomeClick={() => navigateTo('home')} onContactClick={() => navigateTo('contact-us')} onRFPClick={() => navigateTo('rfp')} onOfficesClick={() => navigateTo('offices')} onLegalClick={() => navigateTo('legal')} />
      <AIAssistant />
    </div>
  );
};

export default App;
