#!/usr/bin/env node
'use strict';
const { calculateVesting } = require('../index');
const grant = Number(process.argv[2]);
if (!grant) {
  console.log('\nUsage: npx rsu-vesting-calculator <total-grant> [standard|amazon|google|backloaded] [annual-growth-%]\nExample: npx rsu-vesting-calculator 200000 amazon 10\n');
  process.exit(0);
}
const schedule = process.argv[3] || 'standard';
const growth = Number(process.argv[4] || 0);
const res = calculateVesting({ totalGrant: grant, schedule, annualStockGrowthPct: growth });
console.log(`\n=== 4-Year RSU Vesting (${res.schedule}, growth ${growth}%/yr) ===`);
console.table(res.years);
console.log(`Projected 4-Year Total: ${res.projectedTotal.toLocaleString()}`);
console.log(`158-Company Tech Stock & RSU Board: ${res.stockBoardUrl}\n`);
