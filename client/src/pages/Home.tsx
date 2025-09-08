import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Valuation from "@/components/Valuation";
import About from "@/components/About";
import Process from "@/components/Process";
import Contacts from "@/components/Contacts";
import Footer from "@/components/Footer";
import CallbackModal from "@/components/modals/CallbackModal";
import ServiceModal from "@/components/modals/ServiceModal";
import { useState } from "react";

export default function Home() {
  const [isCallbackModalOpen, setIsCallbackModalOpen] = useState(false);
  const [serviceModalData, setServiceModalData] = useState<{isOpen: boolean, serviceType?: string}>({isOpen: false});

  const openCallbackModal = () => setIsCallbackModalOpen(true);
  const closeCallbackModal = () => setIsCallbackModalOpen(false);

  const openServiceModal = (serviceType: string) => {
    setServiceModalData({isOpen: true, serviceType});
  };

  const closeServiceModal = () => {
    setServiceModalData({isOpen: false});
  };

  return (
    <div className="min-h-screen">
      <Header onCallbackClick={openCallbackModal} />
      <Hero onConsultationClick={openCallbackModal} onExpertiseClick={openCallbackModal} />
      <Services onServiceClick={openServiceModal} />
      <Valuation />
      <About />
      <Process />
      <Contacts />
      <Footer />
      
      <CallbackModal 
        isOpen={isCallbackModalOpen} 
        onClose={closeCallbackModal} 
      />
      
      <ServiceModal
        isOpen={serviceModalData.isOpen}
        onClose={closeServiceModal}
        serviceType={serviceModalData.serviceType}
      />
    </div>
  );
}
