export type FootMeasurements = {
  lengthMM: number;
  widthMM: number;
  ukSize: string;
  usSize: string;
  euSize: string;
};

/**
 * Converts foot length to global shoe sizes using industry-standard formulas.
 * Most sizing systems are based on 'Last Length', which is foot length + allowance.
 */
export const convertToSizes = (lengthMM: number): { uk: string; us: string; eu: string } => {
  const footLengthCM = lengthMM / 10;
  // Industry standard: Allowance of approx 15-17mm for wiggle room
  const lastLengthCM = footLengthCM + 1.7; 
  
  // EU size: (Last Length in cm) * 1.5
  const eu = Math.round(lastLengthCM * 1.5);
  
  // UK size: (Last Length in inches * 3) - 25
  const lastLengthInches = (lastLengthCM * 10) / 25.4;
  const uk = Math.max(1, Math.round(lastLengthInches * 3 - 25));
  
  // US size (Adult Men/Unisex): UK + 1
  const us = uk + 1;

  return {
    uk: uk.toString(),
    us: us.toString(),
    eu: eu.toString(),
  };
};

/**
 * Simulates high-precision Vision detection.
 * Calibrates against standard A4 Paper (210mm x 297mm).
 */
export const simulateCVAnalysis = async (imageFile: string | File): Promise<FootMeasurements> => {
  // Artificial delay to simulate frame-by-frame processing
  await new Promise((resolve) => setTimeout(resolve, 3000));
  
  // SIMULATION LOGIC:
  // 1. Detect A4 paper corners (210x297mm)
  // 2. Determine px-to-mm ratio based on paper detection
  // 3. Segment foot contour and measure maximum bounding box
  
  // Generating a realistic adult foot length (e.g., 262mm is approx UK size 8)
  const baseLength = 262 + (Math.random() * 10 - 5); 
  const baseWidth = 98 + (Math.random() * 6 - 3);

  // Ensure two decimal precision for professional look
  const calibratedLength = parseFloat(baseLength.toFixed(1));
  const calibratedWidth = parseFloat(baseWidth.toFixed(1));
  
  const sizes = convertToSizes(calibratedLength);
  
  return {
    lengthMM: Math.round(calibratedLength),
    widthMM: Math.round(calibratedWidth),
    ukSize: sizes.uk,
    usSize: sizes.us,
    euSize: sizes.eu,
  };
};
