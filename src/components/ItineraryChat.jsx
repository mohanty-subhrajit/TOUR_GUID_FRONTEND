import React, { useState, useRef, useEffect } from 'react';
import { Paper, TextInput, ActionIcon, ScrollArea, Text, Avatar, Group, Badge } from '@mantine/core';
import { Send, Bot, User as UserIcon, Sparkles } from 'lucide-react';

const ItineraryChat = ({ tripData, onItineraryUpdate }) => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      text: `Hi! I've created your ${tripData.days}-day itinerary for ${tripData.destination}. Feel free to ask me to make changes!`,
      timestamp: new Date()
    },
    {
      id: 2,
      type: 'bot',
      text: 'You can ask me things like:\n• "Add a sunset cruise on day 2"\n• "Replace lunch on day 3 with a local food tour"\n• "Add more adventure activities"\n• "Remove the morning activity on day 1"',
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollAreaRef = useRef(null);
  const viewport = useRef(null);

  useEffect(() => {
    // Scroll to bottom when new messages arrive
    if (viewport.current) {
      viewport.current.scrollTo({ top: viewport.current.scrollHeight, behavior: 'smooth' });
    }
  }, [messages]);

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const userMessage = {
      id: Date.now(),
      type: 'user',
      text: inputValue,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const botResponse = {
        id: Date.now() + 1,
        type: 'bot',
        text: generateBotResponse(inputValue),
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
      
      // Call parent update function
      if (onItineraryUpdate) {
        onItineraryUpdate(inputValue);
      }
    }, 1500);
  };

  const generateBotResponse = (userInput) => {
    const input = userInput.toLowerCase();
    
    if (input.includes('add') || input.includes('include')) {
      return "Great! I've added that to your itinerary. The schedule has been updated to include this new activity. Would you like me to adjust anything else?";
    } else if (input.includes('remove') || input.includes('delete')) {
      return "Done! I've removed that from your schedule and adjusted the timing accordingly. Is there anything else you'd like to change?";
    } else if (input.includes('replace') || input.includes('change')) {
      return "Perfect! I've made that replacement in your itinerary. The new activity fits nicely into your schedule. Any other modifications?";
    } else if (input.includes('budget') || input.includes('cost')) {
      return "I've reviewed your budget allocation. I can adjust the spending across accommodation, food, and activities. Would you like me to reallocate your budget?";
    } else if (input.includes('time') || input.includes('schedule')) {
      return "I've adjusted the timing for that activity. Your daily schedule has been optimized to ensure smooth transitions between activities.";
    } else {
      return "I understand! Let me update your itinerary with that change. I'll make sure everything flows well together. Anything else you'd like to modify?";
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <Paper 
      shadow="lg" 
      radius="xl" 
      className="h-full flex flex-col border-2 border-[#9FD3C7] overflow-hidden"
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-[#9FD3C7] to-[#E4BAD4] p-4 text-[#333333]">
        <Group justify="space-between">
          <Group gap="sm">
            <div className="w-10 h-10 bg-white/40 rounded-full flex items-center justify-center backdrop-blur-sm">
              <Bot className="w-6 h-6 text-[#333333]" />
            </div>
            <div>
              <Text fw={700} size="sm" className="text-[#333333]">AI Travel Assistant</Text>
              <Text size="xs" className="opacity-90 text-[#333333]">Edit your itinerary</Text>
            </div>
          </Group>
          <Badge 
            variant="light" 
            color="gray" 
            size="sm"
            leftSection={<Sparkles className="w-3 h-3" />}
            className="bg-white/60 text-[#333333]"
          >
            Online
          </Badge>
        </Group>
      </div>

      {/* Messages Area */}
      <ScrollArea 
        className="flex-grow p-4 bg-[#FAF9F6]"
        viewportRef={viewport}
        h={400}
      >
        <div className="space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex items-start gap-3 ${
                message.type === 'user' ? 'flex-row-reverse' : 'flex-row'
              }`}
            >
              <Avatar
                radius="xl"
                size="md"
                className={message.type === 'bot' ? 'bg-[#9FD3C7]' : 'bg-[#E4BAD4]'}
              >
                {message.type === 'bot' ? (
                  <Bot className="w-5 h-5 text-[#333333]" />
                ) : (
                  <UserIcon className="w-5 h-5 text-[#333333]" />
                )}
              </Avatar>
              
              <div
                className={`max-w-[75%] rounded-2xl px-4 py-3 ${
                  message.type === 'bot'
                    ? 'bg-white border border-[#9FD3C7] shadow-sm'
                    : 'bg-gradient-to-r from-[#E4BAD4] to-[#E4BAD4]/80 text-[#333333] shadow-md'
                }`}
              >
                <Text 
                  size="sm" 
                  className={message.type === 'bot' ? 'text-[#333333]' : 'text-[#333333]'}
                  style={{ whiteSpace: 'pre-line' }}
                >
                  {message.text}
                </Text>
                <Text 
                  size="xs" 
                  className={`mt-1 ${message.type === 'bot' ? 'text-[#333333]/60' : 'text-[#333333]/70'}`}
                >
                  {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </Text>
              </div>
            </div>
          ))}
          
          {isTyping && (
            <div className="flex items-start gap-3">
              <Avatar radius="xl" size="md" className="bg-[#9FD3C7]">
                <Bot className="w-5 h-5 text-[#333333]" />
              </Avatar>
              <div className="bg-white border border-[#9FD3C7] rounded-2xl px-4 py-3 shadow-sm">
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-[#9FD3C7] rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                  <div className="w-2 h-2 bg-[#9FD3C7] rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                  <div className="w-2 h-2 bg-[#9FD3C7] rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                </div>
              </div>
            </div>
          )}
        </div>
      </ScrollArea>

      {/* Input Area */}
      <div className="p-4 bg-white border-t-2 border-[#9FD3C7]">
        <Group gap="xs">
          <TextInput
            placeholder="Ask me to modify your itinerary..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            className="flex-grow"
            size="md"
            radius="xl"
            styles={{
              input: {
                border: '2px solid #9FD3C7',
                color: '#333333',
                '&:focus': {
                  borderColor: '#E4BAD4'
                }
              }
            }}
          />
          <ActionIcon
            size="lg"
            radius="xl"
            onClick={handleSendMessage}
            disabled={!inputValue.trim()}
            className="shadow-lg hover:shadow-xl transition-all bg-[#F6C667] hover:bg-[#F6C667]/90"
          >
            <Send className="w-5 h-5 text-[#333333]" />
          </ActionIcon>
        </Group>
        <Text size="xs" c="dimmed" className="mt-2 text-center text-[#333333]/60">
          Press Enter to send • Shift + Enter for new line
        </Text>
      </div>
    </Paper>
  );
};

export default ItineraryChat;
