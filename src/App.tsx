import { useCallback, useRef, useState } from 'react';
import { EnergyTipsSection } from './components/EnergyTipsSection';
import { FloatingChatWidget } from './components/FloatingChatWidget';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProductCatalogSection } from './components/ProductCatalogSection';
import { RenewableEnergySection } from './components/RenewableEnergySection';
import { SavingsCalculatorSection } from './components/SavingsCalculatorSection';

export default function App() {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [queuedPrompt, setQueuedPrompt] = useState<{
    id: number;
    text: string;
  } | null>(null);
  const promptCounterRef = useRef(0);

  const handleOpenChat = useCallback((initialMessage?: string) => {
    setIsChatOpen(true);
    if (initialMessage && initialMessage.trim()) {
      promptCounterRef.current += 1;
      setQueuedPrompt({
        id: promptCounterRef.current,
        text: initialMessage.trim(),
      });
    }
  }, []);

  const handleQueuedPromptHandled = useCallback(() => {
    setQueuedPrompt(null);
  }, []);

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar onOpenChat={handleOpenChat} />

      <main>
        <HeroSection onOpenChat={handleOpenChat} />
        <EnergyTipsSection />
        <RenewableEnergySection onOpenChat={handleOpenChat} />
        <ProductCatalogSection onOpenChat={handleOpenChat} />
        <SavingsCalculatorSection onOpenChat={handleOpenChat} />
      </main>

      <Footer onOpenChat={handleOpenChat} />

      <FloatingChatWidget
        isOpen={isChatOpen}
        onToggle={() => setIsChatOpen((prev) => !prev)}
        onClose={() => setIsChatOpen(false)}
        queuedPrompt={queuedPrompt}
        onQueuedPromptHandled={handleQueuedPromptHandled}
      />
    </div>
  );
}
