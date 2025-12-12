import React from 'react';
import { Film, Scaling as Bowling, DoorOpen, Axe, Rocket, Gamepad2, Ship, Ticket, Music, Trophy } from 'lucide-react';

interface Category {
  id: string;
  name: string;
  icon: React.ReactNode;
}

export const categories: Category[] = [
  { id: 'all', name: 'All', icon: null },
  { id: 'movies', name: 'Movies', icon: React.createElement(Film, { size: 20 }) },
  { id: 'bowling', name: 'Bowling', icon: React.createElement(Bowling, { size: 20 }) },
  { id: 'escape-rooms', name: 'Escape Rooms', icon: React.createElement(DoorOpen, { size: 20 }) },
  { id: 'axe-throwing', name: 'Axe Throwing', icon: React.createElement(Axe, { size: 20 }) },
  { id: 'theme-parks', name: 'Theme Parks', icon: React.createElement(Rocket, { size: 20 }) },
  { id: 'arcades', name: 'Arcades', icon: React.createElement(Gamepad2, { size: 20 }) },
  { id: 'cruises', name: 'Cruises', icon: React.createElement(Ship, { size: 20 }) },
  { id: 'experiences', name: 'Experiences', icon: React.createElement(Ticket, { size: 20 }) },
  { id: 'concerts', name: 'Concerts', icon: React.createElement(Music, { size: 20 }) },
  { id: 'sports', name: 'Sports', icon: React.createElement(Trophy, { size: 20 }) }
];