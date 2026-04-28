// Mock data shaped after AppFolio Reports API responses.
// Filterable by date range — values are pre-computed for each range key.

const RANGES = {
  last_7: { label: 'Last 7 days', start: '4/20/2026', end: '4/27/2026' },
  last_15: { label: 'Last 15 days', start: '4/12/2026', end: '4/27/2026' },
  last_30: { label: 'Last 30 days', start: '3/28/2026', end: '4/27/2026' },
  mtd: { label: 'Month to date', start: '4/01/2026', end: '4/27/2026' },
  qtd: { label: 'Quarter to date', start: '4/01/2026', end: '4/27/2026' },
};

const DATA = {
  last_7: {
    delinquency: {
      total_tenants: 9, total_amount: 21620.55, prior_total_amount: 23420.10,
      d0_30: 4200.00, d30_60: 9220.00, d60_90: 4850.50, d90: 3350.05,
      evictions_count: 2, eviction_amount: 8400.00,
      subsidy_amount: 1820.00, net_pursuing: 11400.55,
    },
    applications: { total: 22, denied: 4, approved: 11, pending: 7 },
    renewals: { expiring: 6, notice_given: 2, outstanding: 9 },
    vacancy: {
      total_units: 412, vacant_units: 28, rented_vacant: 6, unrented: 22,
      unrented_60: 5, ready: 14, ready_30: 3,
      avg_days_vacant_ready: 17.4, posted_to_website: 19,
      excluded_units: 7,
    },
    properties: { lost: 0, gained: 1 },
  },
  last_15: {
    delinquency: {
      total_tenants: 16, total_amount: 38660.20, prior_total_amount: 42440.85,
      d0_30: 8480.00, d30_60: 14220.00, d60_90: 8850.50, d90: 7109.70,
      evictions_count: 3, eviction_amount: 12600.00,
      subsidy_amount: 2920.00, net_pursuing: 23140.20,
    },
    applications: { total: 47, denied: 9, approved: 24, pending: 14 },
    renewals: { expiring: 12, notice_given: 4, outstanding: 17 },
    vacancy: {
      total_units: 412, vacant_units: 31, rented_vacant: 9, unrented: 22,
      unrented_60: 4, ready: 16, ready_30: 2,
      avg_days_vacant_ready: 15.8, posted_to_website: 20,
      excluded_units: 7,
    },
    properties: { lost: 1, gained: 2 },
  },
  last_30: {
    delinquency: {
      total_tenants: 26, total_amount: 58340.75, prior_total_amount: 64100.00,
      d0_30: 12100.00, d30_60: 22340.00, d60_90: 14990.50, d90: 8910.25,
      evictions_count: 4, eviction_amount: 16800.00,
      subsidy_amount: 4220.00, net_pursuing: 37320.75,
    },
    applications: { total: 89, denied: 17, approved: 46, pending: 26 },
    renewals: { expiring: 24, notice_given: 9, outstanding: 31 },
    vacancy: {
      total_units: 412, vacant_units: 34, rented_vacant: 14, unrented: 20,
      unrented_60: 4, ready: 14, ready_30: 2,
      avg_days_vacant_ready: 14.2, posted_to_website: 18,
      excluded_units: 7,
    },
    properties: { lost: 1, gained: 3 },
  },
  mtd: {
    delinquency: {
      total_tenants: 24, total_amount: 53720.00, prior_total_amount: 59220.00,
      d0_30: 10800.00, d30_60: 20400.00, d60_90: 13420.00, d90: 9100.00,
      evictions_count: 4, eviction_amount: 16800.00,
      subsidy_amount: 3980.00, net_pursuing: 32940.00,
    },
    applications: { total: 78, denied: 14, approved: 41, pending: 23 },
    renewals: { expiring: 21, notice_given: 7, outstanding: 28 },
    vacancy: {
      total_units: 412, vacant_units: 32, rented_vacant: 12, unrented: 20,
      unrented_60: 4, ready: 14, ready_30: 2,
      avg_days_vacant_ready: 14.6, posted_to_website: 18,
      excluded_units: 7,
    },
    properties: { lost: 1, gained: 2 },
  },
  qtd: {
    delinquency: {
      total_tenants: 28, total_amount: 64480.30, prior_total_amount: 71040.00,
      d0_30: 11200.00, d30_60: 25800.00, d60_90: 17120.00, d90: 10360.30,
      evictions_count: 5, eviction_amount: 21000.00,
      subsidy_amount: 5440.00, net_pursuing: 38040.30,
    },
    applications: { total: 104, denied: 22, approved: 53, pending: 29 },
    renewals: { expiring: 29, notice_given: 11, outstanding: 36 },
    vacancy: {
      total_units: 412, vacant_units: 35, rented_vacant: 16, unrented: 19,
      unrented_60: 3, ready: 14, ready_30: 2,
      avg_days_vacant_ready: 13.8, posted_to_website: 17,
      excluded_units: 7,
    },
    properties: { lost: 1, gained: 4 },
  },
};

// Drill-down: example delinquent tenants
const DELINQUENT_TENANTS = [
  { id: 1, name: 'Madeline Reyes', unit: 'Cypress Hollow #214', balance: 8420.50, days: 92, status: 'Eviction', last_paid: '2026-01-12' },
  { id: 2, name: 'Travis Okonkwo', unit: 'Linden Court #B6', balance: 5210.00, days: 71, status: 'Notice', last_paid: '2026-02-09' },
  { id: 3, name: 'Priya Bhatt', unit: 'Aspen Glen #C12', balance: 4850.50, days: 64, status: 'Past', last_paid: '2026-02-22' },
  { id: 4, name: 'Daniel Hwang', unit: 'Marchmont #309', balance: 4310.00, days: 58, status: 'Past', last_paid: '2026-02-28' },
  { id: 5, name: 'Sara Lindqvist', unit: 'Cypress Hollow #118', balance: 3890.20, days: 48, status: 'Past', last_paid: '2026-03-09' },
  { id: 6, name: 'Marcus Webb', unit: 'Granite Ridge #404', balance: 3210.00, days: 41, status: 'Past', last_paid: '2026-03-16' },
  { id: 7, name: 'Aisha Tomlinson', unit: 'Aspen Glen #A2', balance: 2780.00, days: 36, status: 'Past', last_paid: '2026-03-21' },
  { id: 8, name: 'Brent Galarza', unit: 'Marchmont #112', balance: 2420.00, days: 34, status: 'Past', last_paid: '2026-03-23' },
  { id: 9, name: 'Lin Park', unit: 'Linden Court #C9', balance: 2110.00, days: 32, status: 'Past', last_paid: '2026-03-25' },
  { id: 10, name: 'Heath Bourdain', unit: 'Granite Ridge #211', balance: 1980.00, days: 31, status: 'Past', last_paid: '2026-03-26' },
];

const EXCLUDED_UNITS = [
  { id: 1, unit: 'Maple Crest #M1', property: 'Maple Crest', reason: 'Owner-occupied', include: 'No', updated: '2026-02-14' },
  { id: 2, unit: 'Maple Crest #M2', property: 'Maple Crest', reason: 'Owner-occupied', include: 'No', updated: '2026-02-14' },
  { id: 3, unit: 'Birch Lane #001', property: 'Birch Lane', reason: 'Model unit', include: 'No', updated: '2025-11-08' },
  { id: 4, unit: 'Birch Lane #002', property: 'Birch Lane', reason: 'Office / Leasing', include: 'No', updated: '2025-11-08' },
  { id: 5, unit: 'Sunset Vista #SV-A', property: 'Sunset Vista', reason: 'Under renovation', include: 'No', updated: '2026-03-21' },
  { id: 6, unit: 'Sunset Vista #SV-B', property: 'Sunset Vista', reason: 'Under renovation', include: 'No', updated: '2026-03-21' },
  { id: 7, unit: 'Harbor Pointe #H7', property: 'Harbor Pointe', reason: 'HOA reserved', include: 'No', updated: '2026-01-30' },
];

const VACANT_UNITS = [
  { id: 1, unit: 'Cypress Hollow #312', status: 'Ready', days: 8, rent: 2150, posted: true },
  { id: 2, unit: 'Aspen Glen #B4', status: 'Ready', days: 12, rent: 1980, posted: true },
  { id: 3, unit: 'Linden Court #A1', status: 'Turnover', days: 4, rent: 2240, posted: false },
  { id: 4, unit: 'Marchmont #205', status: 'Ready', days: 22, rent: 2090, posted: true },
  { id: 5, unit: 'Granite Ridge #108', status: 'Ready 30+', days: 38, rent: 2310, posted: true },
  { id: 6, unit: 'Cypress Hollow #007', status: 'Turnover', days: 3, rent: 1860, posted: false },
  { id: 7, unit: 'Aspen Glen #C1', status: 'Ready', days: 14, rent: 2040, posted: true },
  { id: 8, unit: 'Linden Court #B2', status: 'Unrented 60+', status_severe: true, days: 64, rent: 2180, posted: true },
];

const APPLICATIONS_DETAIL = [
  { id: 1, applicant: 'Yael Berenson', unit: 'Cypress Hollow #312', status: 'Approved', received: '2026-04-22', score: 'A' },
  { id: 2, applicant: 'Caleb Mwangi', unit: 'Marchmont #205', status: 'Pending', received: '2026-04-24', score: '—' },
  { id: 3, applicant: 'Florence Ito', unit: 'Aspen Glen #B4', status: 'Denied', received: '2026-04-21', score: 'D' },
  { id: 4, applicant: 'Rashida Park', unit: 'Linden Court #A1', status: 'Approved', received: '2026-04-19', score: 'B' },
  { id: 5, applicant: 'Theo Blanchard', unit: 'Granite Ridge #108', status: 'Pending', received: '2026-04-25', score: '—' },
  { id: 6, applicant: 'Magnus Eriksen', unit: 'Cypress Hollow #007', status: 'Approved', received: '2026-04-18', score: 'A' },
];

const TREND_7 = [
  // 14-day mini sparkline of delinquent total $ (thousands)
  62.4, 63.1, 63.8, 64.2, 64.0, 63.5, 63.9, 63.2, 62.8, 62.5, 62.6, 62.3, 62.1, 62.18,
];

const VACANCY_TREND = [29, 30, 31, 33, 32, 31, 31];

window.RP_DATA = { RANGES, DATA, DELINQUENT_TENANTS, VACANT_UNITS, APPLICATIONS_DETAIL, TREND_7, VACANCY_TREND, EXCLUDED_UNITS };
