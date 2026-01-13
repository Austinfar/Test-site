import React from 'react';
import { Link } from 'react-router-dom';
import SEO from './SEO';
import BookingFlow from './BookingFlow';

const BookingPage: React.FC = () => {

  return (
    <>
      <SEO
        title="Book a Call"
        description="Schedule a meeting with us to discuss how we can help you scale your business."
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: 'Book a Call',
          description: 'Schedule a meeting with us.'
        }}
      />

      <div className="min-h-screen bg-black">
        {/* Breadcrumb Navigation */}
        <nav className="border-b border-white/5 bg-black/50 backdrop-blur-lg sticky top-0 z-40">
          <div className="max-w-7xl mx-auto px-6 py-4">
            <div className="flex items-center gap-2 text-sm">
              <Link to="/" className="text-gray-400 hover:text-white transition-colors">
                Home
              </Link>
              <span className="text-gray-600">/</span>
              <span className="text-white">Booking</span>
            </div>
          </div>
        </nav>

        {/* Content Section */}
        <section className="py-20 px-6 relative">
          <div className="max-w-4xl mx-auto relative z-10">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Book a <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Call</span>
              </h1>
              <p className="text-xl text-gray-400">
                Select a time below that works best for you.
              </p>
            </div>

            <BookingFlow />
          </div>

          {/* Background Glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-4xl bg-purple-500/5 blur-[100px] pointer-events-none" />
        </section>
      </div>
    </>
  );
};

export default BookingPage;
