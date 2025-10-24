import React, { useState, useEffect } from 'react';
import { Stepper, Button, Group, Timeline, Badge, Text, Paper, ThemeIcon } from '@mantine/core';
import { DatePickerInput } from '@mantine/dates';
import dayjs from 'dayjs';
import {
  Plane, Calendar, DollarSign, Users, MapPin, CheckCircle, ChevronLeft, ChevronRight,
  User, Heart, Briefcase, Shield, Map, Clock, ChevronDown, ChevronUp, Clock2, X, Send, Search, Shirt, Sparkles
} from 'lucide-react';

const GuidedInputFlow = ({ tripData, setTripData, onFlowComplete, setAppState }) => {
  const [showGettingStarted, setShowGettingStarted] = useState(true);
  const [active, setActive] = useState(0);
  const [localData, setLocalData] = useState(tripData);
  const [dateRange, setDateRange] = useState([null, null]);

  useEffect(() => {
    // Check if user has already started filling data
    const hasStartedFilling = localData.destination || localData.days > 0 || localData.budget > 0;
    if (hasStartedFilling) {
      setShowGettingStarted(false);
      let startStep = 0;
      if (localData.destination) startStep = 1;
      if (localData.destination && localData.days > 0 && localData.budget > 0) startStep = 2;
      if (localData.destination && localData.days > 0 && localData.budget > 0 && localData.tripType) startStep = 3;
      setActive(startStep);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const nextStep = () => {
    if (active === 0 && !localData.destination) return;
    if (active === 1 && (!localData.days || !localData.budget)) return;
    if (active === 2 && !localData.tripType) return;

    if (active < 4) {
      setActive((current) => current + 1);
    } else {
      setTripData(localData);
      onFlowComplete();
    }
  };

  const prevStep = () => {
    if (active > 0) {
      setActive((current) => current - 1);
    } else {
      setAppState('INITIAL_SCREEN');
    }
  };

  const handleInterestToggle = (interest) => {
    setLocalData(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };
  
  const handleTripTypeSelect = (type) => {
    let numPeople = 1;
    if (type === 'Partner Trip') numPeople = 2;
    if (type === 'Family Trip' || type === 'Friends Trip') numPeople = localData.numberOfPeople > 2 ? localData.numberOfPeople : 4; // Default to 4 for groups if not set higher

    setLocalData({...localData, tripType: type, numberOfPeople: numPeople});
  };


  const TripTypeButton = ({ type, icon: Icon, label }) => (
    <button
      onClick={() => handleTripTypeSelect(type)}
      className={`p-4 mx-1 rounded-2xl flex flex-col items-center justify-center transition duration-200 w-20 h-20 text-sm font-medium ${
        localData.tripType === type
          ? 'text-white bg-indigo-600 shadow-2xl ring-4 ring-indigo-300/70'
          : 'text-gray-600 bg-white border border-gray-300 hover:bg-indigo-50 hover:border-indigo-400 shadow-lg'
      }`}
    >
      <Icon className="w-6 h-6 mb-1" />
      <span>{label}</span>
    </button>
  );

  const commonInterests = [
    'Must-see Attractions', 'Great Food', 'Hidden Gems', 'Tours & Experiences',
    'Trekking Adventure', 'Buddhist Monasteries', 'Motorcycle Touring',
    'Mountain Climbing', 'Unique Wildlife', 'Cultural Festivals',
    'Scenic Lakes', 'Add Interest'
  ];

  useEffect(() => {
    if (active === 4 && localData.interests.length === 0) {
      setLocalData(prev => ({
        ...prev,
        interests: ['Must-see Attractions', 'Great Food', 'Hidden Gems']
      }));
    }
  }, [active, localData.interests.length]);

  const renderStepContent = (stepIndex) => {
    switch (stepIndex) {
      case 0:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-extrabold text-gray-800">Where are you planning to go?</h2>
            <p className="text-gray-500 font-medium">We start with the destination.</p>
            <div className="relative pt-4">
              <input
                value={localData.destination || ''}
                onChange={(e) => setLocalData({...localData, destination: e.target.value})}
                placeholder="Start typing the city or region..."
                className="w-full pl-4 pr-10 py-3 border-2 border-indigo-300 rounded-xl text-lg focus:border-indigo-600 focus:ring-4 focus:ring-indigo-100 focus:outline-none transition duration-150 shadow-inner font-medium text-gray-700"
              />
              <MapPin className="absolute right-3 top-7 w-5 h-5 text-indigo-500" />
            </div>
          </div>
        );
      case 1:
        return (
          <div className="space-y-8">
            <h2 className="text-2xl font-extrabold text-gray-800">How long are you going and what's the budget?</h2>
            <p className="text-gray-500 font-medium">Please provide the essential details for planning.</p>

            <div className="space-y-5">
              <div className="bg-indigo-50 p-4 rounded-xl border border-indigo-200 shadow-inner">
                <label className="block text-sm font-bold text-indigo-700 mb-2 flex items-center"><Calendar className="w-4 h-4 mr-1" /> Number of Days (Max 7)</label>
                <input
                  type="number"
                  value={localData.days || ''}
                  onChange={(e) => setLocalData({...localData, days: Math.min(7, parseInt(e.target.value) || 0)})}
                  className="w-full px-4 py-3 border border-indigo-300 rounded-xl text-lg focus:ring-indigo-500 focus:border-indigo-500 shadow-md font-medium text-gray-700"
                  min="1" max="7"
                />
              </div>

              <div className="bg-indigo-50 p-4 rounded-xl border border-indigo-200 shadow-inner">
                <label className="block text-sm font-bold text-indigo-700 mb-2 flex items-center"><DollarSign className="w-4 h-4 mr-1" /> Estimated Budget (in Rupees - INR)</label>
                <input
                  type="number"
                  value={localData.budget || ''}
                  onChange={(e) => setLocalData({...localData, budget: parseInt(e.target.value) || 0})}
                  className="w-full px-4 py-3 border border-indigo-300 rounded-xl text-lg focus:ring-indigo-500 focus:border-indigo-500 shadow-md font-medium text-gray-700"
                  min="1000"
                />
              </div>
            </div>
          </div>
        );
      case 2:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-extrabold text-gray-800">What kind of trip are you planning?</h2>
            <p className="text-gray-500 font-medium">Select the trip type that best describes your group.</p>

            <div className="flex justify-between flex-wrap gap-2 pt-4">
              <TripTypeButton type="Solo Trip" icon={User} label="Solo Trip" />
              <TripTypeButton type="Partner Trip" icon={Heart} label="Partner Trip" />
              <TripTypeButton type="Friends Trip" icon={Users} label="Friends Trip" />
              <TripTypeButton type="Family Trip" icon={Shield} label="Family Trip" />
            </div>

            {(localData.tripType === 'Friends Trip' || localData.tripType === 'Family Trip') && (
              <div className="pt-6 space-y-3 bg-indigo-50 p-4 rounded-xl border border-indigo-200 shadow-inner animate-fade-in">
                <label className="block text-lg font-bold text-gray-800 flex items-center"><Users className="w-5 h-5 mr-2 text-indigo-700"/> How many people?</label>
                <input
                  type="number"
                  value={localData.numberOfPeople || ''}
                  onChange={(e) => setLocalData({...localData, numberOfPeople: parseInt(e.target.value) || 1})}
                  className="w-full px-4 py-3 border border-indigo-300 rounded-xl text-lg focus:ring-indigo-500 focus:border-indigo-500 shadow-md font-medium text-gray-700"
                  min="2"
                  placeholder="e.g., 4"
                />
              </div>
            )}

            <div className="pt-6 mt-2 border-t border-indigo-200">
              <label className="block text-lg font-bold text-gray-800 mb-3">Are you travelling with pets?</label>
              <button className="px-5 py-2 mr-3 rounded-xl text-gray-700 border border-gray-300 bg-white hover:bg-gray-100 transition shadow-lg font-medium">Yes</button>
              <button className="px-5 py-2 rounded-xl text-white font-extrabold bg-indigo-600 hover:bg-indigo-700 transition shadow-xl">No</button>
            </div>
          </div>
        );
      case 3:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-extrabold text-gray-800">When are you going?</h2>
            <p className="text-gray-500 font-medium">
              Selected trip duration: <span className="font-bold text-indigo-600">{localData.days || 5} days</span>
            </p>

            <div className="mt-6">
              <Paper shadow="sm" p="xl" radius="lg" className="border-2 border-indigo-200 bg-gradient-to-br from-indigo-50 to-purple-50">
                <div className="flex items-center justify-center mb-4">
                  <Clock className="w-6 h-6 text-indigo-600 mr-2" />
                  <Text fw={700} size="lg" className="text-gray-800">Select Your Travel Dates</Text>
                </div>
                
                <DatePickerInput
                  type="range"
                  label="Travel Period"
                  placeholder="Pick start and end dates"
                  value={dateRange}
                  onChange={(value) => {
                    setDateRange(value);
                    if (value[0] && value[1]) {
                      const days = dayjs(value[1]).diff(dayjs(value[0]), 'day') + 1;
                      setLocalData({
                        ...localData,
                        startDate: value[0],
                        endDate: value[1],
                        days: Math.min(days, localData.days) // Keep within original duration
                      });
                    }
                  }}
                  minDate={new Date()}
                  size="lg"
                  radius="md"
                  className="mb-4"
                  styles={{
                    input: {
                      fontSize: '16px',
                      padding: '12px',
                      border: '2px solid #e0e7ff',
                      '&:focus': {
                        borderColor: '#6366f1'
                      }
                    }
                  }}
                  clearable
                  valueFormat="MMM DD, YYYY"
                  leftSection={<Calendar className="w-5 h-5 text-indigo-500" />}
                />

                {dateRange[0] && dateRange[1] && (
                  <div className="mt-4 p-4 bg-white rounded-xl border border-indigo-200">
                    <div className="grid grid-cols-2 gap-4 text-center">
                      <div>
                        <Text size="xs" c="dimmed" className="mb-1">Start Date</Text>
                        <Text fw={600} className="text-indigo-600">
                          {dayjs(dateRange[0]).format('MMM DD, YYYY')}
                        </Text>
                      </div>
                      <div>
                        <Text size="xs" c="dimmed" className="mb-1">End Date</Text>
                        <Text fw={600} className="text-indigo-600">
                          {dayjs(dateRange[1]).format('MMM DD, YYYY')}
                        </Text>
                      </div>
                    </div>
                    <div className="mt-3 pt-3 border-t border-gray-200 text-center">
                      <Text size="sm" c="dimmed">
                        Total Duration: <span className="font-bold text-gray-800">
                          {dayjs(dateRange[1]).diff(dayjs(dateRange[0]), 'day') + 1} days
                        </span>
                      </Text>
                    </div>
                  </div>
                )}

                <div className="mt-4 text-center">
                  <Button
                    variant="subtle"
                    size="sm"
                    onClick={() => {
                      setDateRange([null, null]);
                      setLocalData({...localData, startDate: null, endDate: null});
                    }}
                    className="text-indigo-600"
                  >
                    I don't know my dates yet
                  </Button>
                </div>
              </Paper>

              <Paper shadow="sm" p="md" radius="lg" className="mt-4 bg-blue-50 border border-blue-200">
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                      <Text size="sm" c="white" fw={700}>💡</Text>
                    </div>
                  </div>
                  <div>
                    <Text size="sm" fw={600} className="text-blue-900 mb-1">Travel Tip</Text>
                    <Text size="xs" c="dimmed">
                      Booking in advance often gets you better deals on flights and accommodation. 
                      We'll optimize your itinerary based on your selected dates.
                    </Text>
                  </div>
                </div>
              </Paper>
            </div>
          </div>
        );
      case 4:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-extrabold text-gray-800">Tell us what you're interested in</h2>
            <p className="text-gray-500 font-medium">Select all preferences that apply to refine your itinerary.</p>

            <div className="flex flex-wrap gap-2 pt-4">
              {commonInterests.map(interest => (
                <button
                  key={interest}
                  onClick={() => handleInterestToggle(interest)}
                  className={`px-4 py-2 rounded-full border transition duration-200 text-sm font-medium shadow-lg ${
                    localData.interests.includes(interest)
                      ? 'bg-green-600 text-white border-green-600 shadow-2xl ring-2 ring-green-300/70 font-bold'
                      : 'bg-indigo-50 text-indigo-700 border-indigo-300 hover:bg-indigo-100'
                  }`}
                >
                  {localData.interests.includes(interest) && <CheckCircle className="w-4 h-4 inline mr-1" />}
                  {interest}
                </button>
              ))}
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  // Getting Started Screen
  if (showGettingStarted) {
    return (
      <div className="fixed inset-0 bg-gray-900 bg-opacity-70 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto transform transition-all border-t-8 border-indigo-600">
          <div className="p-8">
            <button 
              onClick={() => setAppState('INITIAL_SCREEN')} 
              className="absolute top-4 right-4 text-gray-400 hover:text-indigo-600 p-1 rounded-full hover:bg-indigo-50 transition"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 mb-4 animate-pulse">
                <Plane className="w-10 h-10 text-white" />
              </div>
              <h1 className="text-4xl font-extrabold text-gray-900 mb-3">Welcome to TripGUI</h1>
              <Badge 
                size="lg" 
                variant="gradient" 
                gradient={{ from: 'indigo', to: 'purple' }}
                className="mb-3"
                leftSection={<Sparkles className="w-4 h-4" />}
              >
                AI-Powered Trip Planning
              </Badge>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Let's create your perfect travel itinerary in just a few simple steps!
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              {/* Left Column - Timeline */}
              <Paper shadow="sm" p="md" radius="lg" className="bg-gradient-to-br from-indigo-50 to-purple-50 border-2 border-indigo-200">
                <Text size="lg" fw={700} className="mb-4 text-gray-800">Your Planning Journey</Text>
                <Timeline active={-1} bulletSize={32} lineWidth={3} color="indigo">
                  <Timeline.Item 
                    bullet={<MapPin className="w-4 h-4" />}
                    title={<Text fw={600} size="sm">Choose Destination</Text>}
                  >
                    <Text c="dimmed" size="xs" className="mt-1">
                      Tell us where you want to go
                    </Text>
                  </Timeline.Item>

                  <Timeline.Item 
                    bullet={<Calendar className="w-4 h-4" />}
                    title={<Text fw={600} size="sm">Duration & Budget</Text>}
                  >
                    <Text c="dimmed" size="xs" className="mt-1">
                      Set your trip length and budget
                    </Text>
                  </Timeline.Item>

                  <Timeline.Item 
                    bullet={<Users className="w-4 h-4" />}
                    title={<Text fw={600} size="sm">Trip Type</Text>}
                  >
                    <Text c="dimmed" size="xs" className="mt-1">
                      Solo, family, or group travel
                    </Text>
                  </Timeline.Item>

                  <Timeline.Item 
                    bullet={<Clock className="w-4 h-4" />}
                    title={<Text fw={600} size="sm">Travel Dates</Text>}
                  >
                    <Text c="dimmed" size="xs" className="mt-1">
                      When do you want to travel
                    </Text>
                  </Timeline.Item>

                  <Timeline.Item 
                    bullet={<Heart className="w-4 h-4" />}
                    title={<Text fw={600} size="sm">Interests</Text>}
                  >
                    <Text c="dimmed" size="xs" className="mt-1">
                      What activities you enjoy
                    </Text>
                  </Timeline.Item>
                </Timeline>
              </Paper>

              {/* Right Column - Features */}
              <div className="space-y-4">
                <Paper shadow="sm" p="lg" radius="lg" className="border border-blue-200 hover:shadow-md transition-shadow">
                  <div className="flex items-start space-x-4">
                    <ThemeIcon size={48} radius="md" variant="gradient" gradient={{ from: 'blue', to: 'cyan' }}>
                      <Shield className="w-6 h-6" />
                    </ThemeIcon>
                    <div>
                      <Text fw={700} size="md" className="mb-1">Smart Recommendations</Text>
                      <Text size="sm" c="dimmed">
                        AI analyzes your preferences to suggest the best hotels, restaurants, and activities
                      </Text>
                    </div>
                  </div>
                </Paper>

                <Paper shadow="sm" p="lg" radius="lg" className="border border-green-200 hover:shadow-md transition-shadow">
                  <div className="flex items-start space-x-4">
                    <ThemeIcon size={48} radius="md" variant="gradient" gradient={{ from: 'teal', to: 'green' }}>
                      <DollarSign className="w-6 h-6" />
                    </ThemeIcon>
                    <div>
                      <Text fw={700} size="md" className="mb-1">Budget Optimization</Text>
                      <Text size="sm" c="dimmed">
                        Get the most value from your budget with smart allocation across accommodation, food, and activities
                      </Text>
                    </div>
                  </div>
                </Paper>

                <Paper shadow="sm" p="lg" radius="lg" className="border border-purple-200 hover:shadow-md transition-shadow">
                  <div className="flex items-start space-x-4">
                    <ThemeIcon size={48} radius="md" variant="gradient" gradient={{ from: 'grape', to: 'pink' }}>
                      <Map className="w-6 h-6" />
                    </ThemeIcon>
                    <div>
                      <Text fw={700} size="md" className="mb-1">Day-by-Day Itinerary</Text>
                      <Text size="sm" c="dimmed">
                        Receive a detailed schedule with time slots, locations, and travel tips for each day
                      </Text>
                    </div>
                  </div>
                </Paper>
              </div>
            </div>

            <Group justify="center" gap="md" className="mt-8">
              <Button
                size="lg"
                onClick={() => setShowGettingStarted(false)}
                variant="gradient"
                gradient={{ from: 'indigo', to: 'purple' }}
                rightSection={<ChevronRight className="w-5 h-5" />}
                className="shadow-lg hover:shadow-xl transition-all"
              >
                Start Planning Now
              </Button>
              
              <Button
                size="lg"
                onClick={() => setAppState('INITIAL_SCREEN')}
                variant="default"
              >
                Back to Home
              </Button>
            </Group>

            <Text size="xs" c="dimmed" ta="center" className="mt-6">
              ⏱️ Takes approximately 2-3 minutes • 🔒 Your data is secure
            </Text>
          </div>
        </div>
      </div>
    );
  }

  // Main Stepper Flow
  return (
    <div className="fixed inset-0 bg-gray-900 bg-opacity-70 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto transform transition-all border-t-8 border-indigo-600 flex flex-col">

        <div className="p-6 border-b border-indigo-100 flex justify-between items-center sticky top-0 bg-white z-10">
          <div className="space-y-1">
              <p className="text-xs text-indigo-500 font-bold uppercase">Powered by AI</p>
              <h2 className="text-xl font-extrabold text-gray-800">{localData.destination || 'Trip Planning'}</h2>
          </div>
          <button onClick={() => setAppState('INITIAL_SCREEN')} className="text-gray-400 hover:text-indigo-600 p-1 rounded-full hover:bg-indigo-50 transition">
              <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 sm:p-8 flex-grow">
          <Stepper 
            active={active} 
            onStepClick={setActive}
            color="indigo"
            size="sm"
            className="mb-8"
          >
            <Stepper.Step 
              label="Destination" 
              description="Where to go"
              icon={<MapPin className="w-4 h-4" />}
            >
              {renderStepContent(0)}
            </Stepper.Step>
            
            <Stepper.Step 
              label="Duration & Budget" 
              description="Trip details"
              icon={<Calendar className="w-4 h-4" />}
            >
              {renderStepContent(1)}
            </Stepper.Step>
            
            <Stepper.Step 
              label="Trip Type" 
              description="Travel group"
              icon={<Users className="w-4 h-4" />}
            >
              {renderStepContent(2)}
            </Stepper.Step>

            <Stepper.Step 
              label="Travel Dates" 
              description="When to go"
              icon={<Clock className="w-4 h-4" />}
            >
              {renderStepContent(3)}
            </Stepper.Step>
            
            <Stepper.Step 
              label="Interests" 
              description="What you like"
              icon={<Heart className="w-4 h-4" />}
            >
              {renderStepContent(4)}
            </Stepper.Step>

            <Stepper.Completed>
              <div className="text-center py-8">
                <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-800 mb-2">All Set!</h3>
                <p className="text-gray-600">Click "Generate Plan" to create your personalized itinerary.</p>
              </div>
            </Stepper.Completed>
          </Stepper>
        </div>

        <div className="p-6 border-t border-indigo-200 bg-indigo-50/70 sticky bottom-0 z-10 shadow-inner">
          <Group justify="space-between">
            <Button
              variant="default"
              onClick={prevStep}
              leftSection={<ChevronLeft className="w-4 h-4" />}
              size="md"
            >
              {active === 0 ? 'Back to Chat' : 'Back'}
            </Button>

            <Button
              onClick={nextStep}
              rightSection={active === 4 ? null : <ChevronRight className="w-4 h-4" />}
              color={active === 4 ? 'green' : 'indigo'}
              size="md"
            >
              {active === 4 ? 'Generate Plan' : 'Next Step'}
            </Button>
          </Group>
        </div>
      </div>
    </div>
  );
};

export default GuidedInputFlow;
