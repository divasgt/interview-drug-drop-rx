import Carousel from "../components/Carousel";
import ContactForm from "../components/ContactForm";
import MapComponent from "../components/MapComponent";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <Carousel />

      {/* Features/Intro Section */}
      <section id="services" className="py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-gray-900">Why Choose Us</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We deliver exceptional quality and performance in every project we touch.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Modern Tech", desc: "Built with the latest frameworks and tools for maximum performance." },
              { title: "Responsive Design", desc: "Looks perfect on every device, from mobile to desktop screens." },
              { title: "Secure & Fast", desc: "Enterprise-grade security meets lightning-fast loading speeds." },
            ].map((feature, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all border border-gray-100 group">
                <div className="w-14 h-14 bg-blue-50 rounded-xl mb-6 flex items-center justify-center text-blue-600 group-hover:scale-110 transition-transform">
                  <span className="text-2xl font-bold">{idx + 1}</span>
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-900">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Map Section */}
      <div id="about">
        <MapComponent />
      </div>

      {/* Contact Section */}
      <ContactForm />
    </main>
  );
}
