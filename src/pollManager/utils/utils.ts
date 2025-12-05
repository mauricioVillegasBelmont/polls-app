// Utility functions for PollManager

// Generate a UUID for the user
export const generateUUID = (): string => {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    const r = Math.random() * 16 | 0;
    const v = c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
};

// Check if the current segment is allowed
export const isSegmentAllowed = (segment: string, allowedSegments: string[]): boolean => {
  return allowedSegments.includes('all') || allowedSegments.includes(segment);
};

// Get segment from URL parameters
export const getSegmentFromUrl = (): string => {
  const params = new URLSearchParams(window.location.search);
  return params.get('s') || 'all';
};

// Calculate progress percentage
export const calculateProgress = (currentStep: number, totalSteps: number): number => {
  if (totalSteps <= 0) return 0;
  return Math.min(1, Math.max(0, currentStep / totalSteps));
};

// Shuffle array (Fisher-Yates algorithm)
export const shuffleArray = <T>(array: T[]): T[] => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};

// Shuffle specific indices of an array
export const shuffleIndices = <T>(array: T[], indicesToShuffle: number[]): T[] => {
  const elementsToShuffle = indicesToShuffle.map(index => array[index]);
  const shuffledElements = shuffleArray(elementsToShuffle);
  
  const newArray = [...array];
  indicesToShuffle.forEach((originalIndex, shuffleIndex) => {
    newArray[originalIndex] = shuffledElements[shuffleIndex];
  });
  
  return newArray;
};