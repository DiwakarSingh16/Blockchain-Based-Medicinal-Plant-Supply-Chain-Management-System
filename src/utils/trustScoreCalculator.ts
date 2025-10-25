export interface TrustScoreFactors {
  labScore: number;
  transportScore: number;
  storageScore: number;
  gpsIntegrityScore: number;
}

export interface TrustScoreResult {
  overall_score: number;
  lab_score: number;
  transport_score: number;
  storage_score: number;
  gps_integrity_score: number;
  risk_level: 'low' | 'medium' | 'high';
  factors: string[];
}

export function calculateTrustScore(
  labVerified: boolean,
  aiConfidence: number | null,
  dnaReportHash: string | null,
  hasGpsData: boolean,
  eventsCount: number,
  temperatureVariance: number | null,
  humidityVariance: number | null
): TrustScoreResult {
  let labScore = 0;
  let transportScore = 50;
  let storageScore = 50;
  let gpsIntegrityScore = 50;
  const factors: string[] = [];

  if (labVerified && dnaReportHash) {
    labScore = 95;
    factors.push('Lab verified with DNA report');
  } else if (labVerified) {
    labScore = 75;
    factors.push('Lab verified');
  } else if (aiConfidence && aiConfidence > 0.8) {
    labScore = 60;
    factors.push('High AI confidence');
  } else {
    labScore = 30;
    factors.push('No verification');
  }

  if (eventsCount > 5) {
    transportScore = 90;
    factors.push('Detailed tracking history');
  } else if (eventsCount > 2) {
    transportScore = 70;
  } else {
    transportScore = 40;
    factors.push('Limited tracking data');
  }

  if (temperatureVariance !== null && humidityVariance !== null) {
    if (temperatureVariance < 5 && humidityVariance < 10) {
      storageScore = 95;
      factors.push('Optimal storage conditions');
    } else if (temperatureVariance < 10 && humidityVariance < 20) {
      storageScore = 75;
    } else {
      storageScore = 50;
      factors.push('Variable storage conditions');
    }
  }

  if (hasGpsData) {
    gpsIntegrityScore = 90;
    factors.push('GPS tracking enabled');
  } else {
    gpsIntegrityScore = 40;
    factors.push('No GPS tracking');
  }

  const overallScore = (
    labScore * 0.4 +
    transportScore * 0.25 +
    storageScore * 0.2 +
    gpsIntegrityScore * 0.15
  );

  let riskLevel: 'low' | 'medium' | 'high';
  if (overallScore >= 80) {
    riskLevel = 'low';
  } else if (overallScore >= 60) {
    riskLevel = 'medium';
  } else {
    riskLevel = 'high';
  }

  return {
    overall_score: Math.round(overallScore),
    lab_score: labScore,
    transport_score: transportScore,
    storage_score: storageScore,
    gps_integrity_score: gpsIntegrityScore,
    risk_level: riskLevel,
    factors
  };
}
