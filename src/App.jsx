import React, { useState } from 'react';
import ChatInterface from './components/ChatInterface';
import AnimatedJourneyFlow from './components/AnimatedJourneyFlow';
import TripPlannerHub from './components/TripPlannerHub';

const App = () => {
  // States: 'INITIAL_SCREEN', 'GUIDED_FLOW', 'PLANNER_HUB'
  const [appState, setAppState] = useState('INITIAL_SCREEN');
  const [tripData, setTripData] = useState({
    destination: 'Paris',
    days: 5,
    budget: 50000,
    tripType: 'Partner Trip',
    interests: ['Eiffel Tower', 'Louvre Museum', 'Local Bakeries'],
    numberOfPeople: 2,
  });

  const handleNavigation = (data, nextState) => {
    setTripData(data);
    setAppState(nextState);
  };

  const handleFlowComplete = () => {
    setAppState('PLANNER_HUB');
  };

  const renderContent = () => {
    switch (appState) {
      case 'INITIAL_SCREEN':
        return <ChatInterface
                  onNavigation={handleNavigation}
                  setAppState={setAppState}
                  setTripData={setTripData}
                  currentTripData={tripData}
                />;

      case 'GUIDED_FLOW':
        return (
            <AnimatedJourneyFlow
              tripData={tripData}
              setTripData={setTripData}
              onFlowComplete={handleFlowComplete}
              setAppState={setAppState}
            />
        );

      case 'PLANNER_HUB':
        return <TripPlannerHub tripData={tripData} setAppState={setAppState} />;

      default:
        return <ChatInterface
                  onNavigation={handleNavigation}
                  setAppState={setAppState}
                  setTripData={setTripData}
                  currentTripData={tripData}
                />;
    }
  };

  return (
    <div className="min-h-screen w-full bg-white">
      {renderContent()}
    </div>
  );
};

export default App;