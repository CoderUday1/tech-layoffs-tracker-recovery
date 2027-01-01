'use strict';

const SCHEDULES = {
  standard: [25, 25, 25, 25],
  amazon: [5, 15, 40, 40],
  google: [38, 32, 20, 10],
  backloaded: [10, 20, 30, 40],
};

function calculateVesting({ totalGrant, schedule = 'standard', annualStockGrowthPct = 0 } = {}) {
  const grant = Number(totalGrant);
  if (!Number.isFinite(grant) || grant <= 0) throw new Error('totalGrant must be positive');
  const weights = Array.isArray(schedule) ? schedule : SCHEDULES[String(schedule).toLowerCase()] || SCHEDULES.standard;
  const g = Number(annualStockGrowthPct || 0) / 100;

  let cumulative = 0;
  const years = weights.map((pct, idx) => {
    const year = idx + 1;
    const baseValue = grant * (pct / 100);
    const projectedValue = Math.round(baseValue * Math.pow(1 + g, year));
    cumulative += projectedValue;
    return { year, vestPercent: pct, baseValue: Math.round(baseValue), projectedValue, cumulativeValue: cumulative };
  });

  return {
    totalGrant: grant,
    schedule: Array.isArray(schedule) ? 'custom' : schedule,
    annualStockGrowthPct,
    projectedTotal: cumulative,
    years,
    stockBoardUrl: 'https://iloveresume.tech/intel/stocks',
    esopVisualizerUrl: 'https://iloveresume.tech/esop-calculator',
  };
}

module.exports = { calculateVesting, SCHEDULES };
