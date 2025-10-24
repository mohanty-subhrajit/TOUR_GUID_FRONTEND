import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DatePickerInput } from '@mantine/dates';
import dayjs from 'dayjs';
import {
  MapPin, Calendar, DollarSign, Users, Heart, Clock, 
  CheckCircle, ChevronRight, X, User as UserIcon, Shield, Sparkles
} from 'lucide-react';

const AnimatedJourneyFlow = ({ tripData, setTripData, onFlowComplete, setAppState }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [localData, setLocalData] = useState(tripData);
  const [completedSteps, setCompletedSteps] = useState([]);
  const [dateRange, setDateRange] = useState([null, null]);

  const steps = [
    {
      id: 0,
      icon: MapPin,
      title: 'Choose Destination',
      description: 'Tell us where you want to go',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      id: 1,
      icon: Calendar,
      title: 'Duration & Budget',
      description: 'Set your trip length and budget',
      color: 'from-purple-500 to-pink-500'
    },
    {
      id: 2,
      icon: Users,
      title: 'Trip Type',
      description: 'Solo, family, or group travel',
      color: 'from-green-500 to-teal-500'
    },
    {
      id: 3,
      icon: Clock,
      title: 'Travel Dates',
      description: 'When do you want to travel',
      color: 'from-orange-500 to-red-500'
    },
    {
      id: 4,
      icon: Heart,
      title: 'Interests',
      description: 'What activities you enjoy',
      color: 'from-pink-500 to-rose-500'
    }
  ];

  const handleNext = () => {
    if (validateCurrentStep()) {
      setCompletedSteps([...completedSteps, currentStep]);
      if (currentStep < steps.length - 1) {
        setCurrentStep(currentStep + 1);
      } else {
        setTripData(localData);
        onFlowComplete();
      }
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    } else {
      setAppState('INITIAL_SCREEN');
    }
  };

  const validateCurrentStep = () => {
    switch (currentStep) {
      case 0:
        return localData.destination && localData.destination.trim() !== '';
      case 1:
        return localData.days > 0 && localData.budget > 0;
      case 2:
        return localData.tripType && localData.tripType !== '';
      case 3:
        return true; // Optional dates
      case 4:
        return localData.interests && localData.interests.length > 0;
      default:
        return true;
    }
  };

  const handleTripTypeSelect = (type) => {
    let numPeople = 1;
    if (type === 'Partner Trip') numPeople = 2;
    if (type === 'Family Trip' || type === 'Friends Trip') numPeople = 4;
    setLocalData({ ...localData, tripType: type, numberOfPeople: numPeople });
  };

  const handleInterestToggle = (interest) => {
    const interests = localData.interests || [];
    setLocalData({
      ...localData,
      interests: interests.includes(interest)
        ? interests.filter(i => i !== interest)
        : [...interests, interest]
    });
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-4"
          >
            <div className="relative">
              <input
                type="text"
                value={localData.destination || ''}
                onChange={(e) => setLocalData({ ...localData, destination: e.target.value })}
                placeholder="e.g., Paris, Tokyo, New York..."
                className="w-full px-5 py-3 text-base border-2 border-[#9FD3C7] rounded-xl focus:border-[#E4BAD4] focus:ring-4 focus:ring-[#9FD3C7]/20 outline-none transition-all bg-white shadow-lg text-[#333333]"
                autoFocus
              />
              <MapPin className="absolute right-4 top-3.5 w-5 h-5 text-[#9FD3C7]" />
            </div>
          </motion.div>
        );

      case 1:
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-4"
          >
            <div className="bg-gradient-to-br from-[#9FD3C7]/20 to-[#E4BAD4]/20 p-4 rounded-xl border-2 border-[#9FD3C7]">
              <label className="flex items-center text-sm font-bold text-[#333333] mb-2">
                <Calendar className="w-4 h-4 mr-2 text-[#9FD3C7]" />
                Number of Days (Max 14)
              </label>
              <input
                type="number"
                value={localData.days || ''}
                onChange={(e) => setLocalData({ ...localData, days: Math.min(14, parseInt(e.target.value) || 0) })}
                className="w-full px-4 py-2.5 border-2 border-[#9FD3C7] rounded-lg text-base focus:ring-[#E4BAD4] focus:border-[#E4BAD4] shadow-md text-[#333333]"
                min="1"
                max="14"
              />
            </div>

            <div className="bg-gradient-to-br from-[#9FD3C7]/20 to-[#E4BAD4]/20 p-4 rounded-xl border-2 border-[#9FD3C7]">
              <label className="flex items-center text-sm font-bold text-[#333333] mb-2">
                <DollarSign className="w-4 h-4 mr-2 text-[#9FD3C7]" />
                Budget (in INR)
              </label>
              <input
                type="number"
                value={localData.budget || ''}
                onChange={(e) => setLocalData({ ...localData, budget: parseInt(e.target.value) || 0 })}
                className="w-full px-4 py-2.5 border-2 border-[#9FD3C7] rounded-lg text-base focus:ring-[#E4BAD4] focus:border-[#E4BAD4] shadow-md text-[#333333]"
                min="1000"
              />
            </div>
          </motion.div>
        );

      case 2:
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            <div className="grid grid-cols-2 gap-4">
              {[
                { type: 'Solo Trip', icon: UserIcon, color: 'blue' },
                { type: 'Partner Trip', icon: Heart, color: 'pink' },
                { type: 'Friends Trip', icon: Users, color: 'green' },
                { type: 'Family Trip', icon: Shield, color: 'purple' }
              ].map(({ type, icon: Icon, color }) => (
                <motion.button
                  key={type}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleTripTypeSelect(type)}
                  className={`p-6 rounded-2xl border-2 transition-all ${
                    localData.tripType === type
                      ? 'border-[#9FD3C7] bg-gradient-to-br from-[#9FD3C7] to-[#E4BAD4] text-[#333333] shadow-2xl'
                      : 'border-gray-200 bg-white hover:border-[#9FD3C7] hover:shadow-lg'
                  }`}
                >
                  <Icon className={`w-8 h-8 mx-auto mb-2 ${localData.tripType === type ? 'text-[#333333]' : 'text-[#9FD3C7]'}`} />
                  <div className={`font-bold text-sm ${localData.tripType === type ? 'text-[#333333]' : 'text-[#333333]/70'}`}>
                    {type}
                  </div>
                </motion.button>
              ))}
            </div>

            {(localData.tripType === 'Friends Trip' || localData.tripType === 'Family Trip') && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="bg-green-50 p-4 rounded-xl border-2 border-green-200"
              >
                <label className="flex items-center text-sm font-bold text-green-700 mb-2">
                  <Users className="w-4 h-4 mr-2" />
                  How many people?
                </label>
                <input
                  type="number"
                  value={localData.numberOfPeople || ''}
                  onChange={(e) => setLocalData({ ...localData, numberOfPeople: parseInt(e.target.value) || 1 })}
                  className="w-full px-4 py-2.5 border-2 border-green-300 rounded-lg text-base focus:ring-green-500 focus:border-green-500"
                  min="2"
                />
              </motion.div>
            )}
          </motion.div>
        );

      case 3:
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-4"
          >
            <div className="bg-gradient-to-br from-orange-50 to-red-50 p-4 rounded-xl border-2 border-orange-200">
              <DatePickerInput
                type="range"
                label="Travel Period"
                placeholder="Pick start and end dates"
                value={dateRange}
                onChange={(value) => {
                  setDateRange(value);
                  if (value[0] && value[1]) {
                    setLocalData({
                      ...localData,
                      startDate: value[0],
                      endDate: value[1]
                    });
                  }
                }}
                minDate={new Date()}
                size="md"
                radius="md"
                clearable
                valueFormat="MMM DD, YYYY"
                leftSection={<Calendar className="w-4 h-4 text-orange-500" />}
              />
            </div>

            {dateRange[0] && dateRange[1] && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-4 bg-white rounded-lg border-2 border-orange-300 shadow-lg"
              >
                <div className="text-center">
                  <div className="text-xs text-gray-600 mb-1">Selected Duration</div>
                  <div className="text-xl font-bold text-orange-600">
                    {dayjs(dateRange[1]).diff(dayjs(dateRange[0]), 'day') + 1} days
                  </div>
                </div>
              </motion.div>
            )}
          </motion.div>
        );

      case 4:
        const interests = [
          'Must-see Attractions', 'Great Food', 'Hidden Gems', 'Tours & Experiences',
          'Trekking Adventure', 'Buddhist Monasteries', 'Motorcycle Touring',
          'Mountain Climbing', 'Unique Wildlife', 'Cultural Festivals'
        ];

        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-4"
          >
            <div className="flex flex-wrap gap-3">
              {interests.map((interest, index) => (
                <motion.button
                  key={interest}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleInterestToggle(interest)}
                  className={`px-5 py-3 rounded-full border-2 transition-all font-medium text-sm ${
                    (localData.interests || []).includes(interest)
                      ? 'bg-gradient-to-r from-[#9FD3C7] to-[#E4BAD4] text-[#333333] border-[#9FD3C7] shadow-lg'
                      : 'bg-white text-[#333333]/70 border-gray-300 hover:border-[#9FD3C7] hover:shadow-md'
                  }`}
                >
                  {(localData.interests || []).includes(interest) && (
                    <CheckCircle className="w-4 h-4 inline mr-1" />
                  )}
                  {interest}
                </motion.button>
              ))}
            </div>
          </motion.div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-[#9FD3C7] via-[#B8D4CF] to-[#E4BAD4] flex items-center justify-center p-4 z-50 overflow-y-auto">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="w-full max-w-4xl bg-[#FAF9F6] rounded-2xl shadow-2xl overflow-hidden my-4"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-[#9FD3C7] to-[#E4BAD4] p-4 text-[#333333] relative">
          <button
            onClick={() => setAppState('INITIAL_SCREEN')}
            className="absolute top-4 right-4 p-1.5 hover:bg-white/30 rounded-full transition"
          >
            <X className="w-5 h-5 text-[#333333]" />
          </button>
          <div className="flex items-center gap-2 mb-1">
            <Sparkles className="w-6 h-6 text-[#F6C667]" />
            <h2 className="text-2xl font-extrabold text-[#333333]">Your Planning Journey</h2>
          </div>
          <p className="text-[#333333]/70 text-sm">Step {currentStep + 1} of {steps.length}</p>
        </div>

        <div className="grid md:grid-cols-5 gap-6 p-6">
          {/* Vertical Timeline */}
          <div className="md:col-span-2">
            <div className="relative">
              {/* Vertical Line */}
              <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#9FD3C7] via-[#B8D4CF] to-[#E4BAD4]"></div>
              
              {steps.map((step, index) => {
                const Icon = step.icon;
                const isCompleted = completedSteps.includes(index);
                const isCurrent = currentStep === index;
                const isPast = index < currentStep;

                return (
                  <motion.div
                    key={step.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`relative pl-14 pb-6 ${index === steps.length - 1 ? 'pb-0' : ''}`}
                  >
                    {/* Icon Circle */}
                    <motion.div
                      animate={{
                        scale: isCurrent ? [1, 1.2, 1] : 1,
                        rotate: isCompleted ? 360 : 0
                      }}
                      transition={{ duration: 0.5 }}
                      className={`absolute left-0 w-10 h-10 rounded-full flex items-center justify-center shadow-lg ${
                        isCompleted
                          ? 'bg-[#9FD3C7]'
                          : isCurrent
                          ? 'bg-gradient-to-br from-[#9FD3C7] to-[#E4BAD4]'
                          : 'bg-gray-200'
                      }`}
                    >
                      {isCompleted ? (
                        <CheckCircle className="w-5 h-5 text-white" />
                      ) : (
                        <Icon className={`w-5 h-5 ${isCurrent ? 'text-white' : 'text-gray-400'}`} />
                      )}
                    </motion.div>

                    {/* Content */}
                    <div className={`transition-all ${isCurrent ? 'opacity-100' : 'opacity-50'}`}>
                      <h3 className={`text-base font-bold mb-0.5 ${isCurrent ? 'text-[#333333]' : 'text-[#333333]/60'}`}>
                        {step.title}
                      </h3>
                      <p className="text-xs text-[#333333]/60">{step.description}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Content Area */}
          <div className="md:col-span-3">
            <div className="min-h-[320px] flex flex-col">
              <div className="flex-grow">
                <motion.h3
                  key={currentStep}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-xl font-bold text-[#333333] mb-4"
                >
                  {steps[currentStep].title}
                </motion.h3>

                <AnimatePresence mode="wait">
                  {renderStepContent()}
                </AnimatePresence>
              </div>

              {/* Navigation Buttons */}
              <div className="flex justify-between items-center mt-6 pt-4 border-t border-[#9FD3C7]/30">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleBack}
                  className="px-5 py-2.5 bg-white border-2 border-[#9FD3C7] text-[#333333] font-semibold rounded-lg hover:bg-[#9FD3C7]/10 transition text-sm"
                >
                  {currentStep === 0 ? 'Back to Home' : 'Back'}
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleNext}
                  disabled={!validateCurrentStep()}
                  className={`px-6 py-2.5 rounded-lg font-bold text-[#333333] transition flex items-center gap-2 text-sm ${
                    validateCurrentStep()
                      ? 'bg-[#F6C667] hover:bg-[#F6C667]/90 shadow-lg'
                      : 'bg-gray-300 cursor-not-allowed'
                  }`}
                >
                  {currentStep === steps.length - 1 ? 'Generate Plan' : 'Continue'}
                  <ChevronRight className="w-4 h-4" />
                </motion.button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default AnimatedJourneyFlow;
