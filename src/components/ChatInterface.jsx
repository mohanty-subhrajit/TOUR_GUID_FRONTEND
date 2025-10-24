import React, { useState, useEffect } from 'react';
import { Plane, Send, MapPin, Compass, Globe, Mountain, Sparkles, ArrowDown } from 'lucide-react';
import { motion } from 'framer-motion';
import { parseUserInput } from '../lib/utils';
import SignIn from './SignIn';
import SignUp from './SignUp';
import TextType from './TextType';

const ChatInterface = ({ onNavigation, setTripData, currentTripData }) => {
  const [input, setInput] = useState('');
  const [showSignIn, setShowSignIn] = useState(false);
  const [showSignUp, setShowSignUp] = useState(false);

  useEffect(() => {
    setTripData({ destination: '', days: 0, budget: 0, tripType: '', interests: [], numberOfPeople: 1 });
  }, [setTripData]);

  const handleSubmit = (currentInput = input) => {
    if (!currentInput.trim()) return;
    const parsedData = parseUserInput(currentInput);
    const newTripData = { ...currentTripData, ...parsedData };
    const isComplete = newTripData.destination && newTripData.days > 0 && newTripData.budget > 0;
    if (isComplete) {
      onNavigation(newTripData, 'PLANNER_HUB');
    } else {
      setTripData(newTripData);
      onNavigation(newTripData, 'GUIDED_FLOW');
    }
    setInput('');
  };

  const backgroundStyle = {
    background: 'linear-gradient(170deg, #9FD3C7 0%, #B8D4CF 50%, #E4BAD4 100%)',
  };

  return (
    <div className="w-full overflow-x-hidden bg-[#FAF9F6]">
      {/* Modals */}
      {showSignIn && (
        <SignIn
          onClose={() => setShowSignIn(false)}
          onSwitchToSignUp={() => {
            setShowSignIn(false);
            setShowSignUp(true);
          }}
        />
      )}
      {showSignUp && (
        <SignUp
          onClose={() => setShowSignUp(false)}
          onSwitchToSignIn={() => {
            setShowSignUp(false);
            setShowSignIn(true);
          }}
        />
      )}

      {/* Fixed Header */}
      <motion.header 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-[#9FD3C7]/90 border-b border-[#E4BAD4]/30 shadow-lg"
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="bg-gradient-to-r from-[#9FD3C7] to-[#E4BAD4] p-2 rounded-lg shadow-md"
            >
              <Plane className="w-6 h-6 text-white" />
            </motion.div>
            <span className="text-2xl font-bold tracking-wider text-[#333333]">TripGAI</span>
          </div>
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setShowSignUp(true)}
              className="px-5 py-2 text-sm bg-white/90 backdrop-blur-sm text-[#333333] font-semibold rounded-full hover:bg-white transition shadow-md border border-[#9FD3C7]/40"
            >
              Sign Up
            </button>
            <button
              onClick={() => setShowSignIn(true)}
              className="px-5 py-2 text-sm bg-[#F6C667] text-[#333333] font-semibold rounded-full hover:bg-[#F6C667]/90 transition shadow-md"
            >
              Sign In
            </button>
          </div>
        </div>
      </motion.header>

      {/* Hero Section - Chapter 1 */}
      <section className="min-h-screen flex items-center justify-center relative overflow-hidden" style={backgroundStyle}>
        <div className="absolute inset-0 bg-white/10"></div>
        
        {/* Floating Elements */}
        <motion.div
          animate={{ 
            y: [0, -20, 0],
            rotate: [0, 5, 0]
          }}
          transition={{ duration: 5, repeat: Infinity }}
          className="absolute top-20 right-20 opacity-20"
        >
          <Globe className="w-32 h-32 text-[#333333]" />
        </motion.div>
        
        <motion.div
          animate={{ 
            y: [0, 20, 0],
            x: [0, 10, 0]
          }}
          transition={{ duration: 7, repeat: Infinity }}
          className="absolute bottom-32 left-20 opacity-20"
        >
          <Mountain className="w-40 h-40 text-[#333333]" />
        </motion.div>

        <div className="relative z-10 text-center text-[#333333] px-6 max-w-5xl">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <Sparkles className="w-16 h-16 mx-auto mb-6 text-[#F6C667]" />
          </motion.div>

          <motion.h1 
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-6xl md:text-7xl font-extrabold tracking-tight leading-tight mb-6 min-h-[5rem] text-[#333333]"
            style={{textShadow: '0 4px 20px rgba(0,0,0,0.1)'}}
          >
            <TextType 
              text={[
                "Every Journey Begins With A Dream",
                "Your Story Starts Here",
                "Where Will Your Heart Take You?",
                "Adventure Awaits Around Every Corner"
              ]}
              typingSpeed={80}
              pauseDuration={2500}
              showCursor={true}
              cursorCharacter="|"
            />
          </motion.h1>

          <motion.p 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl text-[#333333]/80 mb-12 max-w-3xl mx-auto font-light leading-relaxed"
          >
            <TextType 
              text={[
                "Close your eyes. Imagine the destination that makes your heart race. Now, let's make it real.",
                "Every traveler has a unique story. What will yours be? Let AI craft your perfect journey.",
                "From hidden gems to iconic landmarks - we'll guide you through experiences of a lifetime."
              ]}
              typingSpeed={50}
              pauseDuration={3500}
              showCursor={false}
            />
          </motion.p>

          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="w-full max-w-3xl mx-auto"
          >
            <div className="p-3 bg-white/50 backdrop-blur-xl rounded-2xl shadow-2xl border-2 border-[#9FD3C7]">
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
                  placeholder="Tell us your dream destination..."
                  className="flex-grow px-6 py-4 bg-white/90 border-none rounded-xl focus:ring-2 focus:ring-[#E4BAD4] text-lg font-medium text-[#333333] placeholder-[#333333]/50"
                />
                <button
                  onClick={() => handleSubmit()}
                  className="px-8 py-4 bg-[#F6C667] text-[#333333] font-bold rounded-xl hover:bg-[#F6C667]/90 transition duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
                >
                  <Send className="w-5 h-5" />
                  <span>Begin Journey</span>
                </button>
              </div>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="mt-16"
          >
            <ArrowDown className="w-8 h-8 mx-auto text-[#333333]/60" />
            <p className="text-sm text-[#333333]/60 mt-2">Scroll to explore</p>
          </motion.div>
        </div>
      </section>

      {/* Story Section 1 - The Dream */}
      <section className="min-h-screen flex items-center bg-gradient-to-br from-[#9FD3C7] via-[#B8D4CF] to-[#E4BAD4] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-[#333333]"
          >
            <div className="inline-block p-3 bg-[#9FD3C7]/50 rounded-2xl mb-6">
              <Compass className="w-12 h-12 text-[#333333]" />
            </div>
            <h2 className="text-5xl font-extrabold mb-6" data-aos="fade-right">
              Chapter One: <span className="text-[#F6C667]">The Dream</span>
            </h2>
            <p className="text-xl leading-relaxed mb-6 text-[#333333]/90" data-aos="fade-up" data-aos-delay="100">
              Picture yourself standing at the edge of adventure. Whether it's the romantic streets of Paris, 
              the ancient temples of Kyoto, or the vibrant markets of Marrakech...
            </p>
            <p className="text-lg leading-relaxed text-[#333333]/80" data-aos="fade-up" data-aos-delay="200">
              Your perfect trip isn't just about the destination. It's about the moments that take your breath away, 
              the food that delights your senses, and the memories that last forever.
            </p>
          </motion.div>

          <motion.div
            initial={{ x: 100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square rounded-3xl bg-gradient-to-br from-[#F6C667] via-[#E4BAD4] to-[#9FD3C7] p-1 shadow-2xl" data-aos="zoom-in">
              <div className="w-full h-full rounded-3xl bg-white/40 backdrop-blur-md flex items-center justify-center">
                <MapPin className="w-32 h-32 text-[#333333]" />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Story Section 2 - The Planning */}
      <section className="min-h-screen flex items-center bg-gradient-to-br from-[#E4BAD4] via-[#B8D4CF] to-[#9FD3C7] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative order-2 md:order-1"
          >
            <div className="grid grid-cols-2 gap-4" data-aos="flip-left">
              {['Destination', 'Budget', 'Activities', 'Timeline'].map((item, i) => (
                <motion.div
                  key={item}
                  whileHover={{ scale: 1.05 }}
                  className="p-6 bg-white/40 backdrop-blur-md rounded-2xl border border-[#9FD3C7] text-center"
                >
                  <h3 className="text-[#333333] font-bold text-lg mb-2">{item}</h3>
                  <div className="w-12 h-12 mx-auto bg-gradient-to-r from-[#9FD3C7] to-[#E4BAD4] rounded-full flex items-center justify-center text-[#333333] font-bold text-xl">
                    {i + 1}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ x: 100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-[#333333] order-1 md:order-2"
          >
            <div className="inline-block p-3 bg-[#E4BAD4]/50 rounded-2xl mb-6">
              <Sparkles className="w-12 h-12 text-[#333333]" />
            </div>
            <h2 className="text-5xl font-extrabold mb-6" data-aos="fade-left">
              Chapter Two: <span className="text-[#F6C667]">The Magic</span>
            </h2>
            <p className="text-xl leading-relaxed mb-6 text-[#333333]/90" data-aos="fade-up" data-aos-delay="100">
              This is where artificial intelligence becomes your personal travel curator. 
              In just a few simple steps, we'll understand your style, your budget, and your dreams.
            </p>
            <p className="text-lg leading-relaxed text-[#333333]/80" data-aos="fade-up" data-aos-delay="200">
              From selecting the perfect hotels to finding hidden local experiences - our AI analyzes 
              thousands of options to create an itinerary that's uniquely yours.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleSubmit("Start planning")}
              className="mt-8 px-8 py-4 bg-[#F6C667] text-[#333333] font-bold rounded-full shadow-xl hover:shadow-2xl hover:bg-[#F6C667]/90 transition duration-300"
              data-aos="fade-up" 
              data-aos-delay="300"
            >
              Start Your Story
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#9FD3C7] via-[#E4BAD4] to-[#F6C667] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-64 h-64 bg-[#F6C667] rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-[#E4BAD4] rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 text-center text-[#333333] px-6 max-w-4xl">
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Plane className="w-20 h-20 mx-auto mb-8 text-[#F6C667]" data-aos="zoom-in" />
          </motion.div>

          <h2 className="text-6xl font-extrabold mb-6" data-aos="fade-up">
            Your Adventure Awaits
          </h2>
          
          <p className="text-2xl mb-12 text-[#333333]/90 leading-relaxed" data-aos="fade-up" data-aos-delay="100">
            The world is vast. Life is short. Let's make every journey count.
          </p>

          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            data-aos="fade-up" 
            data-aos-delay="200"
          >
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => handleSubmit("Let's go")}
              className="px-12 py-5 bg-[#F6C667] text-[#333333] text-xl font-bold rounded-full shadow-2xl hover:shadow-3xl hover:bg-[#F6C667]/90 transition duration-300"
            >
              Begin My Journey
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowSignUp(true)}
              className="px-12 py-5 bg-white/60 backdrop-blur-md text-[#333333] text-xl font-semibold rounded-full border-2 border-[#9FD3C7] hover:bg-white/80 transition duration-300"
            >
              Create Account
            </motion.button>
          </motion.div>

          <p className="mt-12 text-[#333333]/70 text-sm" data-aos="fade-up" data-aos-delay="300">
            ✨ Trusted by 100,000+ travelers worldwide
          </p>
        </div>
      </section>
    </div>
  );
};

export default ChatInterface;