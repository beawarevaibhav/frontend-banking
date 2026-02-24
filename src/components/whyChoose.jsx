import Card from "./card";
import { Wallet, CreditCard, BarChart3, ShieldCheck } from "lucide-react";

function WhyChoose() {
  return (
    <section className="w-full bg-gray-100 py-16">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Title */}
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800">
          Why Choose Our Banking System?
        </h2>

        {/* Cards Grid */}
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          
          <Card
            icon={<Wallet size={28} />}
            title="Account Management"
            description="Open, manage & track accounts easily."
          />

          <Card
            icon={<CreditCard size={28} />}
            title="Transaction History"
            description="Real-time transaction logs."
          />

          <Card
            icon={<BarChart3 size={28} />}
            title="Financial Analytics"
            description="Smart spending insights."
          />

          <Card
            icon={<ShieldCheck size={28} />}
            title="Secure & Encrypted"
            description="End-to-end data protection."
          />

        </div>
      </div>
    </section>
  );
}

export default WhyChoose;