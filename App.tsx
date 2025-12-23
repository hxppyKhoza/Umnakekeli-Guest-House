
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import RoomCard from './components/RoomCard';
import BookingForm from './components/BookingForm';
import { ROOMS, ADDRESS, PHONE, EMAIL, WHATSAPP, BUSINESS_NAME } from './constants';
import { Room } from './types';

const App: React.FC = () => {
  const [currentPath, setCurrentPath] = useState(window.location.hash || '#/');
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);

  // Still listen to hash changes for browser back button support
  useEffect(() => {
    const handleHashChange = () => {
      const newPath = window.location.hash || '#/';
      if (newPath !== currentPath) {
        setCurrentPath(newPath);
      }
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [currentPath]);

  const navigate = (path: string) => {
    window.location.hash = path;
    setCurrentPath(path);
    window.scrollTo(0, 0);
  };

  const renderContent = () => {
    switch (currentPath) {
      case '#/': return (
        <HomeView 
          onNavigate={navigate}
          onSelectRoom={(id) => {
            const room = ROOMS.find(r => r.id === id);
            if (room) {
              setSelectedRoom(room);
              navigate('#/rooms');
            }
          }} 
        />
      );
      case '#/rooms': return (
        <RoomsView 
          selectedRoom={selectedRoom} 
          onClearRoom={() => setSelectedRoom(null)} 
          onSelectRoom={(r) => setSelectedRoom(r)} 
        />
      );
      case '#/about': return <AboutView />;
      case '#/location': return <LocationView />;
      case '#/contact': return <ContactView />;
      case '#/payment-success': return <SuccessView onNavigate={navigate} />;
      default: return <HomeView onNavigate={navigate} onSelectRoom={() => {}} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen selection:bg-amber-100 selection:text-amber-900">
      <Navbar onNavigate={navigate} currentPath={currentPath} />
      <main className="flex-grow">
        {renderContent()}
      </main>
      <Footer onNavigate={navigate} />
      
      {/* WhatsApp FAB */}
      <a 
        href={`https://wa.me/${WHATSAPP}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform z-40 active:scale-95"
      >
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.417-.003 6.557-5.338 11.892-11.893 11.892-1.997-.001-3.951-.5-5.688-1.448l-6.305 1.652zm6.599-3.835c1.544.918 3.033 1.399 4.673 1.4 5.309 0 9.629-4.321 9.632-9.63.001-2.571-1.003-4.989-2.827-6.814-1.824-1.825-4.241-2.83-6.812-2.831-5.307 0-9.628 4.322-9.63 9.63-.001 1.916.556 3.441 1.511 4.96l-.983 3.591 3.638-.976zm10.177-7.038c-.282-.141-1.664-.822-1.923-.916-.258-.094-.446-.141-.634.141-.188.282-.728.916-.892 1.103-.164.188-.329.211-.611.07-2.982-1.488-4.354-2.536-5.118-3.843-.2-.343.199-.318.572-1.063.064-.127.032-.239-.016-.334-.047-.094-.446-1.076-.611-1.474-.16-.388-.323-.335-.446-.341l-.381-.007c-.131 0-.344.049-.523.244-.18.195-.685.669-.685 1.631 0 .962.7 1.892.798 2.022.099.131 1.378 2.105 3.338 2.951 1.559.673 2.115.719 2.871.608.468-.069 1.442-.589 1.643-1.159.201-.569.201-1.057.141-1.159-.06-.101-.22-.162-.501-.303z"/>
        </svg>
      </a>
    </div>
  );
};

// --- Page Views ---

const HomeView: React.FC<{onSelectRoom: (id: string) => void, onNavigate: (path: string) => void}> = ({ onSelectRoom, onNavigate }) => (
  <div className="animate-in fade-in duration-700">
    {/* Hero Section */}
    <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
      <img 
        src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=1920" 
        className="absolute inset-0 w-full h-full object-cover brightness-50"
        alt="Guesthouse Exterior"
      />
      <div className="relative z-10 text-center px-4 max-w-4xl">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight uppercase tracking-widest drop-shadow-lg">
          {BUSINESS_NAME}
        </h1>
        <p className="text-xl md:text-2xl text-stone-200 mb-10 font-light max-w-2xl mx-auto drop-shadow-md">
          Exceptional Comfort & Warm Hospitality in Devon, Gauteng. Experience a "home away from home" unlike any other.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button 
            onClick={() => onNavigate('#/rooms')}
            className="bg-amber-800 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-amber-700 transition-all shadow-xl hover:-translate-y-1 active:scale-95"
          >
            Book Your Stay
          </button>
          <button 
            onClick={() => onNavigate('#/about')}
            className="bg-white/10 backdrop-blur-md text-white border border-white/30 px-8 py-4 rounded-full font-bold text-lg hover:bg-white/20 transition-all shadow-xl active:scale-95"
          >
            Explore More
          </button>
        </div>
      </div>
    </section>

    {/* Welcome Section */}
    <section className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-5xl font-bold mb-8 text-stone-900">A Sanctuary of Peace</h2>
        <p className="text-lg text-stone-600 leading-relaxed max-w-3xl mx-auto">
          Located in the tranquil town of Devon, Umnakekeli Guesthouse offers more than just a place to sleep. We provide a restorative environment where safety, comfort, and affordability meet. Whether you're traveling for business or leisure, our family-run establishment ensures you feel welcomed from the moment you step through our doors.
        </p>
      </div>
    </section>

    {/* Featured Rooms */}
    <section className="py-24 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Rooms</h2>
            <p className="text-stone-500">Carefully curated spaces for every type of guest.</p>
          </div>
          <button 
            onClick={() => onNavigate('#/rooms')}
            className="text-amber-800 font-bold hover:underline hidden md:block"
          >
            View All Rooms &rarr;
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {ROOMS.map(room => (
            <RoomCard key={room.id} room={room} onSelect={onSelectRoom} />
          ))}
        </div>
      </div>
    </section>
  </div>
);

const RoomsView: React.FC<{selectedRoom: Room | null, onClearRoom: () => void, onSelectRoom: (r: Room) => void}> = ({ selectedRoom, onClearRoom, onSelectRoom }) => (
  <div className="py-20 px-4 max-w-7xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
    <div className="text-center mb-16">
      <h1 className="text-4xl md:text-6xl font-bold mb-4">Rooms & Rates</h1>
      <p className="text-stone-500 max-w-2xl mx-auto">All rates include breakfast and access to common areas. Long-stay discounts available upon request.</p>
    </div>

    {selectedRoom ? (
      <div className="max-w-4xl mx-auto">
        <BookingForm selectedRoom={selectedRoom} onCancel={onClearRoom} />
      </div>
    ) : (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {ROOMS.map(room => (
          <RoomCard key={room.id} room={room} onSelect={() => onSelectRoom(room)} />
        ))}
      </div>
    )}
  </div>
);

const AboutView: React.FC = () => (
  <div className="py-20 px-4 max-w-4xl mx-auto animate-in fade-in duration-500">
    <h1 className="text-4xl md:text-6xl font-bold mb-10 text-center uppercase tracking-wider">About Us</h1>
    <div className="prose prose-stone lg:prose-xl max-w-none">
      <p className="text-xl text-stone-700 leading-relaxed mb-6 italic border-l-4 border-amber-900 pl-6">
        "Umnakekeli" means 'Caregiver' in Zulu — and care is exactly what lies at the heart of our guesthouse.
      </p>
      <p className="text-stone-600 mb-6">
        Established as a family-run business, UMNAKEKELI GUESTHOUSE was born out of a passion for hosting and a desire to showcase the unique charm of Devon, Gauteng. We believe that hospitality isn't just about a comfortable bed, but about the memories created and the feeling of belonging.
      </p>
      <img src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=1200" className="w-full h-96 object-cover rounded-3xl my-10 shadow-xl" alt="Lounge Area" />
      <h2 className="text-3xl font-bold mb-4 mt-12">Our Philosophy</h2>
      <p className="text-stone-600 mb-6">
        We prioritize three pillars: Comfort, Safety, and Affordability. In an ever-changing world, we provide a consistent haven where guests can recharge without breaking the bank. Our staff is trained to anticipate your needs, ensuring your stay is seamless from check-in to check-out.
      </p>
      <div className="bg-stone-100 p-8 rounded-2xl border border-stone-200 mt-12">
        <h3 className="text-2xl font-bold mb-4">Why Stay with Us?</h3>
        <ul className="space-y-4">
          <li className="flex items-center gap-3">
            <span className="text-amber-800 text-2xl font-bold">✓</span>
            <span className="font-medium">Personalized family-style service</span>
          </li>
          <li className="flex items-center gap-3">
            <span className="text-amber-800 text-2xl font-bold">✓</span>
            <span className="font-medium">Secure gated parking and 24/7 monitoring</span>
          </li>
          <li className="flex items-center gap-3">
            <span className="text-amber-800 text-2xl font-bold">✓</span>
            <span className="font-medium">Fresh, locally-sourced breakfast</span>
          </li>
        </ul>
      </div>
    </div>
  </div>
);

const LocationView: React.FC = () => (
  <div className="py-20 px-4 max-w-7xl mx-auto animate-in fade-in duration-500">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
      <div>
        <h1 className="text-4xl md:text-6xl font-bold mb-8">How to Find Us</h1>
        <div className="bg-stone-50 p-8 rounded-2xl border border-stone-200 mb-8">
          <p className="text-stone-900 font-bold mb-2 uppercase tracking-wide">Physical Address</p>
          <p className="text-lg text-stone-600 mb-6">{ADDRESS}</p>
          
          <p className="text-stone-900 font-bold mb-2 uppercase tracking-wide">Accessibility</p>
          <p className="text-stone-600 mb-6">
            Devon is conveniently located off the R29 highway, making it an ideal stop-over point between Johannesburg and Secunda.
          </p>
          
          <p className="text-stone-900 font-bold mb-2 uppercase tracking-wide">Nearby Points of Interest</p>
          <ul className="list-disc pl-5 text-stone-600 space-y-2">
            <li>Local artisan shops (5 mins)</li>
            <li>Historical Devon train station (10 mins)</li>
            <li>Suikerbosrand Nature Reserve (45 mins drive)</li>
          </ul>
        </div>
      </div>
      <div className="h-[600px] w-full rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3574.673801830571!2d28.775892!3d-26.353325!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1e912759976378a5%3A0xc3f58a36d773663a!2s148%20Selborne%20St%2C%20Devon%2C%201509!5e0!3m2!1sen!2sza!4v1715423645321!5m2!1sen!2sza" 
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </div>
  </div>
);

const ContactView: React.FC = () => (
  <div className="py-20 px-4 max-w-7xl mx-auto animate-in fade-in duration-500">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
      <div>
        <h1 className="text-4xl md:text-6xl font-bold mb-8">Get In Touch</h1>
        <p className="text-stone-600 mb-10 text-lg">
          Have a specific request or looking for a long-stay corporate booking? Send us a message and we'll get back to you within 24 hours.
        </p>
        
        <div className="space-y-6">
          <div className="flex items-center gap-4">
            <div className="bg-amber-100 p-4 rounded-full text-amber-900">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
            </div>
            <div>
              <p className="font-bold text-stone-900">Phone</p>
              <p className="text-stone-500">{PHONE}</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="bg-amber-100 p-4 rounded-full text-amber-900">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
            </div>
            <div>
              <p className="font-bold text-stone-900">Email</p>
              <p className="text-stone-500">{EMAIL}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white p-8 rounded-3xl shadow-xl border border-stone-100">
        <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); alert('Message sent successfully! We will contact you soon.'); }}>
          <div>
            <label className="block text-sm font-bold text-stone-700 mb-2">Your Name</label>
            <input required type="text" className="w-full px-4 py-3 rounded-xl border-stone-200 bg-stone-50 focus:ring-amber-500 focus:border-amber-500 border" />
          </div>
          <div>
            <label className="block text-sm font-bold text-stone-700 mb-2">Email Address</label>
            <input required type="email" className="w-full px-4 py-3 rounded-xl border-stone-200 bg-stone-50 focus:ring-amber-500 focus:border-amber-500 border" />
          </div>
          <div>
            <label className="block text-sm font-bold text-stone-700 mb-2">Message</label>
            <textarea required rows={5} className="w-full px-4 py-3 rounded-xl border-stone-200 bg-stone-50 focus:ring-amber-500 focus:border-amber-500 border"></textarea>
          </div>
          <button className="w-full bg-stone-900 text-white py-4 rounded-xl font-bold hover:bg-stone-800 transition-colors shadow-lg active:scale-95">
            Send Message
          </button>
        </form>
      </div>
    </div>
  </div>
);

const SuccessView: React.FC<{onNavigate: (path: string) => void}> = ({ onNavigate }) => (
  <div className="py-32 px-4 text-center animate-in fade-in duration-700">
    <div className="bg-stone-50 inline-block p-8 rounded-full mb-8 text-amber-800">
      <svg className="w-20 h-20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7"/></svg>
    </div>
    <h1 className="text-5xl font-bold mb-4">Booking Successful!</h1>
    <p className="text-xl text-stone-600 mb-10 max-w-md mx-auto">
      Thank you for choosing UMNAKEKELI GUESTHOUSE. A confirmation email has been sent to your inbox with your stay details.
    </p>
    <button 
      onClick={() => onNavigate('#/')}
      className="bg-stone-900 text-white px-8 py-4 rounded-full font-bold inline-block hover:scale-105 transition-transform active:scale-95"
    >
      Return to Homepage
    </button>
  </div>
);

export default App;
