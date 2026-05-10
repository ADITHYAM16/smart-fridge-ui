import DashboardHeader from "@/components/dashboard/DashboardHeader";
import TemperatureGauge from "@/components/dashboard/TemperatureGauge";
import FoodInventory from "@/components/dashboard/FoodInventory";
import ExpiryAlerts from "@/components/dashboard/ExpiryAlerts";
import ConsumptionStats from "@/components/dashboard/ConsumptionStats";
import ShoppingReminder from "@/components/dashboard/ShoppingReminder";
import ImageScanner from "@/components/dashboard/ImageScanner";
import VoiceRecognition from "@/components/dashboard/VoiceRecognition";
import CameraScanner from "@/components/dashboard/CameraScanner";

const Index = () => {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background gradients */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary/3 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 container mx-auto px-4 py-6 max-w-7xl">
        <DashboardHeader />

        {/* Temperature Monitoring Section */}
        <section className="mb-6">
          <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-4 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-primary pulse-glow" />
            Temperature Zones
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <TemperatureGauge
              zone="Fridge Main"
              temperature={3.5}
              minTemp={-5}
              maxTemp={15}
              optimalMin={2}
              optimalMax={4}
              icon="fridge"
            />
            <TemperatureGauge
              zone="Crisper"
              temperature={5.2}
              minTemp={-5}
              maxTemp={15}
              optimalMin={4}
              optimalMax={7}
              icon="fridge"
            />
            <TemperatureGauge
              zone="Freezer"
              temperature={-18.5}
              minTemp={-30}
              maxTemp={0}
              optimalMin={-20}
              optimalMax={-16}
              icon="freezer"
            />
            <TemperatureGauge
              zone="Quick Freeze"
              temperature={-24.2}
              minTemp={-30}
              maxTemp={0}
              optimalMin={-26}
              optimalMax={-22}
              icon="freezer"
            />
          </div>
        </section>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Inventory (spans 2 cols on lg) */}
          <div className="lg:col-span-2 space-y-6">
            <FoodInventory />
            <ConsumptionStats />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
              <ImageScanner />
              <VoiceRecognition />
              
              <CameraScanner />
            </div>
          </div>

          {/* Right Column - Alerts & Shopping */}
          <div className="space-y-6">
            <ExpiryAlerts />
            <ShoppingReminder />
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-8 pt-6 border-t border-border/30 text-center">
          <p className="text-xs text-muted-foreground">
            Smart Automation Refrigerator v1.0 • Last sync: just now • 
            <span className="text-primary ml-1">All systems operational</span>
          </p>
        </footer>
      </div>
    </div>
  );
};

export default Index;
