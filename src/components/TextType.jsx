import React, { useState, useEffect } from 'react';

const TextType = ({ 
  text = ["Text typing effect"], 
  typingSpeed = 75, 
  pauseDuration = 1500, 
  showCursor = true,
  cursorCharacter = "|"
}) => {
  const [displayText, setDisplayText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentCharIndex, setCurrentCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const currentString = text[currentIndex];

    if (isPaused) {
      const pauseTimeout = setTimeout(() => {
        setIsPaused(false);
        setIsDeleting(true);
      }, pauseDuration);
      return () => clearTimeout(pauseTimeout);
    }

    if (!isDeleting && currentCharIndex < currentString.length) {
      // Typing forward
      const timeout = setTimeout(() => {
        setDisplayText(currentString.substring(0, currentCharIndex + 1));
        setCurrentCharIndex(currentCharIndex + 1);
      }, typingSpeed);
      return () => clearTimeout(timeout);
    } else if (!isDeleting && currentCharIndex === currentString.length) {
      // Finished typing, pause before deleting
      setIsPaused(true);
    } else if (isDeleting && currentCharIndex > 0) {
      // Deleting
      const timeout = setTimeout(() => {
        setDisplayText(currentString.substring(0, currentCharIndex - 1));
        setCurrentCharIndex(currentCharIndex - 1);
      }, typingSpeed / 2); // Delete faster
      return () => clearTimeout(timeout);
    } else if (isDeleting && currentCharIndex === 0) {
      // Finished deleting, move to next string
      setIsDeleting(false);
      setCurrentIndex((currentIndex + 1) % text.length);
    }
  }, [currentCharIndex, currentIndex, isDeleting, isPaused, text, typingSpeed, pauseDuration]);

  return (
    <span className="inline-block min-h-[1.2em]">
      {displayText}
      {showCursor && (
        <span 
          className="inline-block animate-blink ml-1 font-normal"
          style={{ animation: 'blink 1s step-end infinite' }}
        >
          {cursorCharacter}
        </span>
      )}
    </span>
  );
};

export default TextType;
