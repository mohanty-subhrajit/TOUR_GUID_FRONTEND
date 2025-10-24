// --- Utility Function to Mock AI Parsing ---
export const parseUserInput = (userInput) => {
  const data = {};
  const lowerInput = userInput.toLowerCase();

  // 1. Destination
  const destMatch = lowerInput.match(/to\s+([a-zA-Z\s]+)/);
  if (destMatch && destMatch[1]) {
      const dest = destMatch[1].trim();
      const stopWords = ['for', 'under', 'budget', 'solo', 'partner', 'family', 'friends'];
      let finalDest = [];
      for(let word of dest.split(' ')){
          if(stopWords.includes(word)){
              break;
          }
          finalDest.push(word);
      }
      data.destination = finalDest.map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  } else {
      data.destination = '';
  }

  // 2. Days
  const daysMatch = lowerInput.match(/for\s+(\d+)\s+days?/);
  data.days = daysMatch ? parseInt(daysMatch[1], 10) : 0;

  // 3. Budget
  const budgetMatch = lowerInput.match(/(\d{4,})\s*(rupees|budget|rs)/) || lowerInput.match(/under\s*(\d{4,})/);
  data.budget = budgetMatch ? parseInt(budgetMatch[1] || budgetMatch[2], 10) : 0;

  // 4. Trip Type
  if (lowerInput.includes('solo')) data.tripType = 'Solo Trip';
  else if (lowerInput.includes('partner') || lowerInput.includes('couple')) data.tripType = 'Partner Trip';
  else if (lowerInput.includes('family')) data.tripType = 'Family Trip';
  else if (lowerInput.includes('friends')) data.tripType = 'Friends Trip';
  else data.tripType = '';

  // 5. Interests (Example pre-fill based on common destinations)
  data.interests = data.destination && data.destination.toLowerCase() === 'ladakh' ?
    ['Local Museum (History)', 'Best Local Diner (Great Food)', 'Hidden Hiking Trail (Adventure)'] :
    [];

  // 6. Number of People
  const peopleMatch = lowerInput.match(/(\d+)\s*(people|members)/);
  if (peopleMatch) {
    data.numberOfPeople = parseInt(peopleMatch[1], 10);
  } else if (data.tripType === 'Solo Trip') {
    data.numberOfPeople = 1;
  } else if (data.tripType === 'Partner Trip') {
    data.numberOfPeople = 2;
  } else {
    data.numberOfPeople = 1; // Default
  }

  return data;
};
