export type FootMeasurements = {
  lengthMM: number;
  widthMM: number;
  ukSize: string;
  usSize: string;
  euSize: string;
};

export const convertToSizes = (lengthMM: number): { uk: string; us: string; eu: string } => {
  const lengthCM = lengthMM / 10;
  
  // Approximate conversion formulas for adult men/unisex
  // EU size formula: (length in cm + 2) * 1.5
  const eu = Math.round((lengthCM + 2) * 1.5);
  
  // UK size: (length in inches * 3) - 25
  const lengthInches = lengthMM / 25.4;
  const uk = Math.max(1, Math.round(lengthInches * 3 - 25));
  
  // US size: (length in inches * 3) - 24
  const us = Math.max(1, Math.round(lengthInches * 3 - 24));

  return {
    uk: uk.toString(),
    us: us.toString(),
    eu: eu.toString(),
  };
};

/**
 * Simulates Computer Vision detection.
 * In a real app, this would use TensorFlow.js or a server-side AI model.
 */
export const simulateCVAnalysis = async (imageFile: string | File): Promise<FootMeasurements> => {
  // Artificial delay to simulate processing
  await new Promise((resolve) => setTimeout(resolve, 2500));
  
  // For demonstration, we'll return a semi-random measurement that looks realistic
  // In a real implementation, we'd detect the A4 paper (210x297mm) to calibrate pixels to mm
  const baseLength = 265 + Math.random() * 15; // Realistic adult male foot length in mm
  const baseWidth = 95 + Math.random() * 10;
  
  const sizes = convertToSizes(baseLength);
  
  return {
    lengthMM: Math.round(baseLength),
    widthMM: Math.round(baseWidth),
    ukSize: sizes.uk,
    usSize: sizes.us,
    euSize: sizes.eu,
  };
};
