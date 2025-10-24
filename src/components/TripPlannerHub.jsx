import React, { useState } from 'react';
import {
  Calendar, DollarSign, Users, MapPin, CheckCircle, ChevronLeft, ChevronRight,
  User, Heart, Briefcase, Shield, Map, Clock, ChevronDown, ChevronUp, Clock2, X, Send, Search, Shirt, MessageCircle
} from 'lucide-react';
import ItineraryChat from './ItineraryChat';
import AnimatedGlobe from './AnimatedGlobe';
import dayjs from 'dayjs';

const TripPlannerHub = ({ tripData, setAppState }) => {
  const { destination, days, tripType, interests, budget, numberOfPeople, startDate, endDate } = tripData;
  const [isItineraryOpen, setIsItineraryOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);

  const totalDays = Math.max(1, days || 4);
  const totalBudget = budget || 20000;

  const itineraryDays = Array.from({ length: totalDays }, (_, i) => ({
    day: i + 1,
    title: `Day ${i + 1}: ${i === 0 ? 'Arrival & Sightseeing' : i === totalDays - 1 ? 'Last Day & Departure' : `Explore ${destination}`}`,
    activities: [
      { time: '9:00 AM', desc: 'Hotel Check-in & Breakfast' },
      { time: '11:00 AM', desc: 'Visit a famous local landmark' },
      { time: '2:00 PM', desc: 'Lunch at a highly-rated restaurant' },
      { time: '4:00 PM', desc: 'Explore a local market or trail' },
      { time: '8:00 PM', desc: 'Dinner and evening relaxation' },
    ]
  }));

  const Card = ({ title, icon: Icon, children, colorTheme }) => {
    const themes = {
      blue: {
        bg: 'bg-[#9FD3C7]/20',
        iconBg: 'bg-[#9FD3C7]/40',
        iconColor: 'text-[#333333]',
        shadow: 'hover:shadow-[#9FD3C7]/30'
      },
      pink: {
        bg: 'bg-[#E4BAD4]/20',
        iconBg: 'bg-[#E4BAD4]/40',
        iconColor: 'text-[#333333]',
        shadow: 'hover:shadow-[#E4BAD4]/30'
      },
    };

    const currentTheme = themes[colorTheme] || themes.blue;

    return (
        <div className={`rounded-2xl shadow-lg border border-[#9FD3C7]/50 flex flex-col overflow-hidden transition-all duration-300 hover:scale-[1.03] hover:shadow-2xl ${currentTheme.bg} ${currentTheme.shadow}`}>
        <div className="p-5">
            <div className="flex items-center mb-4">
            <div className={`p-2 rounded-lg mr-3 ${currentTheme.iconBg}`}>
                <Icon className={`w-6 h-6 ${currentTheme.iconColor}`} />
            </div>
            <h3 className="font-extrabold text-lg text-[#333333]">{title}</h3>
            </div>
            <div className="flex-grow text-[#333333]/70">
            {children}
            </div>
        </div>
        </div>
    );
  };

  const dayCardThemes = [
    { bg: 'bg-gradient-to-br from-[#9FD3C7]/30 to-[#9FD3C7]/10', title: 'text-[#333333]', border: 'border-[#9FD3C7]', icon: 'text-[#9FD3C7]' },
    { bg: 'bg-gradient-to-br from-[#E4BAD4]/30 to-[#E4BAD4]/10', title: 'text-[#333333]', border: 'border-[#E4BAD4]', icon: 'text-[#E4BAD4]' },
    { bg: 'bg-gradient-to-br from-[#F6C667]/30 to-[#F6C667]/10', title: 'text-[#333333]', border: 'border-[#F6C667]', icon: 'text-[#F6C667]' },
  ];

  const DayCard = ({ dayData, theme }) => (
    <div className={`p-5 ${theme.bg} rounded-2xl border border-gray-200/50 shadow-lg transition duration-300 hover:shadow-xl hover:-translate-y-1`}>
      <h4 className={`text-lg font-extrabold ${theme.title} mb-3`}>{dayData.title}</h4>
      <ul className={`space-y-2 text-sm text-gray-700 border-l-2 ${theme.border} pl-4`}>
        {dayData.activities.map((activity, index) => (
          <li key={index} className="flex items-start">
            <Clock2 className={`w-4 h-4 mr-3 mt-1 ${theme.icon} flex-shrink-0`} />
            <div>
              <span className="font-semibold">{activity.time}:</span> {activity.desc}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );

  const handleItineraryUpdate = (prompt) => {
    console.log('Updating itinerary with prompt:', prompt);
    // TODO: Implement actual itinerary update logic
  };

  return (
    <div className="p-4 sm:p-8 min-h-screen w-full bg-[#FAF9F6]">
      <div className="max-w-7xl mx-auto">
        <header className="flex flex-col sm:flex-row justify-between sm:items-center mb-10 pt-4">
          <div>
            <h1 className="text-4xl font-extrabold text-[#333333]">Your Trip Plan</h1>
            <p className="text-lg text-[#333333]/70 font-medium mt-1">
              A tailored itinerary for your **{tripType}** to **{destination}**.
            </p>
            {startDate && endDate && (
              <div className="flex items-center gap-2 mt-2">
                <Calendar className="w-4 h-4 text-[#9FD3C7]" />
                <span className="text-sm font-semibold text-[#9FD3C7]">
                  {dayjs(startDate).format('MMM DD, YYYY')} - {dayjs(endDate).format('MMM DD, YYYY')}
                </span>
              </div>
            )}
          </div>
          <div className="flex gap-3 mt-4 sm:mt-0">
            <button
              onClick={() => setIsChatOpen(!isChatOpen)}
              className="px-5 py-2 text-sm text-[#333333] bg-gradient-to-r from-[#9FD3C7] to-[#E4BAD4] rounded-full hover:opacity-90 transition duration-150 font-semibold shadow-lg flex items-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              {isChatOpen ? 'Hide Chat' : 'Edit Itinerary'}
            </button>
            <button
              onClick={() => setAppState('INITIAL_SCREEN')}
              className="px-5 py-2 text-sm text-[#333333] bg-white border-2 border-[#9FD3C7] rounded-full hover:bg-[#9FD3C7]/10 transition duration-150 font-semibold shadow-sm"
            >
              Start New Plan
            </button>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main Content Area */}
          <div className={`space-y-8 transition-all duration-300 ${isChatOpen ? 'lg:col-span-8' : 'lg:col-span-12'}`}>
          {/* Itinerary Section */}
          <div className="p-6 bg-gradient-to-r from-[#9FD3C7] to-[#E4BAD4] text-[#333333] rounded-2xl shadow-2xl border border-[#9FD3C7]">
            <div className="flex items-center mb-2">
              <Calendar className="w-7 h-7 mr-3" />
              <h2 className="text-2xl font-extrabold">Detailed Itinerary</h2>
            </div>
            <p className="text-[#333333]/80 text-base mb-4">Your full {totalDays}-day plan, broken down by day.</p>
            <button
              onClick={() => setIsItineraryOpen(!isItineraryOpen)}
              className="w-full p-4 flex items-center justify-between font-extrabold rounded-xl transition duration-150 shadow-md hover:shadow-lg bg-white/40 hover:bg-white/60"
            >
              <span>{isItineraryOpen ? 'Hide' : 'Show'} Full Itinerary</span>
              {isItineraryOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
            </button>
          </div>

          <div className={`transition-all duration-700 ease-in-out overflow-hidden ${isItineraryOpen ? 'max-h-[3000px] opacity-100' : 'max-h-0 opacity-0'}`}>
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {itineraryDays.map((dayData, index) => (
                <DayCard key={dayData.day} dayData={dayData} theme={dayCardThemes[index % dayCardThemes.length]}/>
              ))}
            </div>
          </div>
          
          {/* Two-Column Cards Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
            {/* Column 1 */}
            <div className="space-y-8">
              <Card title="Budget Planner" icon={DollarSign} colorTheme="blue">
                <p className="text-sm mb-3">
                  Est. Budget: <span className="font-bold text-[#333333]">₹{totalBudget.toLocaleString('en-IN')}</span> for **{numberOfPeople} {numberOfPeople > 1 ? 'people' : 'person'}**.
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="flex justify-between items-center"><span className="font-medium">Accommodation</span> <span className="font-bold text-[#333333]">₹{ (totalBudget * 0.35).toLocaleString('en-IN') }</span></li>
                  <li className="flex justify-between items-center"><span className="font-medium">Activities</span> <span className="font-bold text-[#333333]">₹{ (totalBudget * 0.30).toLocaleString('en-IN') }</span></li>
                  <li className="flex justify-between items-center"><span className="font-medium">Food & Drinks</span> <span className="font-bold text-[#333333]">₹{ (totalBudget * 0.20).toLocaleString('en-IN') }</span></li>
                </ul>
              </Card>
              <Card title="Recommended Places" icon={MapPin} colorTheme="pink">
                <ul className="list-disc list-inside space-y-1 ml-2 text-sm font-medium">
                  {interests.length > 0 ? interests.map((i, idx) => <li key={idx}>{i}</li>) : <><li>Cultural Sites</li><li>Popular Cafés</li><li>Hidden Gems</li></>}
                </ul>
              </Card>
            </div>
            
            {/* Column 2 */}
            <div className="space-y-8">
              <Card title="Packing List" icon={Shirt} colorTheme="pink">
                  <ul className="list-disc list-inside space-y-1 ml-2 text-sm font-medium">
                    <li>Weather-appropriate clothing</li>
                    <li>Toiletries & Personal items</li>
                    <li>First-Aid Kit & Medications</li>
                    <li>Gadgets & Chargers</li>
                  </ul>
              </Card>
               <Card title="Safety & Security" icon={Shield} colorTheme="blue">
                <ul className="list-disc list-inside space-y-1 ml-2 text-sm font-medium">
                    <li>Local Emergency Contacts</li>
                    <li>Altitude Sickness Tips</li>
                    <li>Trusted Contact Sharing</li>
                </ul>
              </Card>
            </div>

            {/* Interactive 3D Globe Map (Spanning both columns) */}
            <div className="md:col-span-2">
              <div className="bg-gradient-to-br from-[#9FD3C7]/30 via-[#B8D4CF]/30 to-[#E4BAD4]/30 rounded-2xl shadow-2xl border border-[#9FD3C7] overflow-hidden transition-all duration-300 hover:shadow-2xl">
                  <div className="p-5 flex items-center bg-gradient-to-r from-[#9FD3C7]/50 to-[#E4BAD4]/50 backdrop-blur-sm border-b border-[#9FD3C7]/50">
                    <div className="p-2 rounded-lg mr-3 bg-[#9FD3C7]/40">
                      <Map className="w-6 h-6 text-[#333333]" />
                    </div>
                    <h3 className="font-extrabold text-lg text-[#333333]">Interactive Globe - Your Journey to {destination}</h3>
                  </div>
                  <div className="w-full h-96 lg:h-[500px] bg-gradient-to-br from-[#333333]/90 to-[#333333]/70 flex items-center justify-center relative">
                      <AnimatedGlobe origin="Mumbai, India" destination={destination} />
                  </div>
              </div>
            </div>
          </div>
          </div>

          {/* Chat Panel - Side Column (Desktop) */}
          {isChatOpen && (
            <div className="hidden lg:block lg:col-span-4 animate-fade-in">
              <div className="sticky top-8">
                <ItineraryChat 
                  tripData={tripData} 
                  onItineraryUpdate={handleItineraryUpdate}
                />
              </div>
            </div>
          )}
        </div>

        {/* Mobile Chat Overlay */}
        {isChatOpen && (
          <div className="lg:hidden fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center sm:justify-center p-4 animate-fade-in">
            <div className="w-full max-w-lg h-[80vh] sm:h-[600px] bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden">
              <div className="h-full flex flex-col">
                <div className="flex justify-between items-center p-4 border-b border-gray-200 bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
                  <h3 className="font-bold text-lg">Edit Itinerary</h3>
                  <button
                    onClick={() => setIsChatOpen(false)}
                    className="p-1 hover:bg-white/20 rounded-full transition"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>
                <div className="flex-grow overflow-hidden">
                  <ItineraryChat 
                    tripData={tripData} 
                    onItineraryUpdate={handleItineraryUpdate}
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TripPlannerHub;
