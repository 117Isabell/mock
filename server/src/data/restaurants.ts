import type { Restaurant } from '../types.js';

const standardHours = {
  monday: { open: '11:30', close: '22:00' },
  tuesday: { open: '11:30', close: '22:00' },
  wednesday: { open: '11:30', close: '22:00' },
  thursday: { open: '11:30', close: '22:00' },
  friday: { open: '11:30', close: '23:00' },
  saturday: { open: '11:30', close: '23:00' },
  sunday: { open: '12:00', close: '21:30' },
};

export const seedRestaurants: Restaurant[] = [
  {
    id: 'camden',
    name: 'Camden High Street',
    city: 'London',
    weeklyHours: standardHours,
    closures: ['2026-12-25'],
  },
  {
    id: 'deansgate',
    name: 'Deansgate',
    city: 'Manchester',
    weeklyHours: {
      ...standardHours,
      // Late night trading: runs past midnight.
      friday: { open: '17:00', close: '01:00' },
      saturday: { open: '12:00', close: '01:00' },
    },
    closures: ['2026-12-25'],
  },
  {
    id: 'broad-street',
    name: 'Broad Street',
    city: 'Birmingham',
    weeklyHours: {
      ...standardHours,
      monday: null,
    },
    closures: [],
  },
  {
    id: 'cardiff-bay',
    name: 'Cardiff Bay',
    city: 'Cardiff',
    weeklyHours: {
      ...standardHours,
      sunday: null,
    },
    closures: ['2026-12-25', '2027-01-01'],
  },
  {
    id: 'princes-street',
    name: 'Princes Street',
    city: 'Edinburgh',
    weeklyHours: {
      ...standardHours,
      saturday: { open: '11:00', close: '00:30' },
    },
    closures: ['2026-12-25'],
  },
];
