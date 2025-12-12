'use client';
/**
 * RoomChargeModal - Legacy wrapper for UniversalChargeModal
 * 
 * This component now uses the Universal Charge Modal which adapts to ANY venue type:
 * - 🏨 Hotels (rooms)
 * - 🚌 Party Bus Fleets (buses)
 * - 🚤 Boat Rentals (boats)
 * - 🏕️ RV Parks (RV sites)
 * - 🏠 Vacation Rentals (properties)
 * - 🎪 Event Venues (spaces)
 * - 🛳️ Cruise Ships (cabins)
 * - ✈️ Airlines (seats)
 * - 🚗 Limo Service (vehicles)
 * - And more!
 * 
 * All existing code continues to work - no changes needed!
 * The modal automatically adapts its labels based on your Venue Configuration.
 */

import { UniversalChargeModal } from './UniversalChargeModal';

// Export as RoomChargeModal for backwards compatibility
export { UniversalChargeModal as RoomChargeModal };
export default UniversalChargeModal;

// Additional exports
export const RoomChargeModalLegacy = UniversalChargeModal;

/**
 * Usage Examples:
 * 
 * 1. Hotel:
 *    <RoomChargeModal amount={50} ... />
 *    Result: "Charge to Room" button, "Enter room number" prompt
 * 
 * 2. Party Bus Fleet:
 *    <RoomChargeModal amount={150} ... />
 *    Result: "Charge to Bus" button, "Enter bus number" prompt
 * 
 * 3. Boat Rental:
 *    <RoomChargeModal amount={200} ... />
 *    Result: "Add to Charter" button, "Enter boat name" prompt
 * 
 * The component automatically detects your active Venue Configuration
 * and adjusts all labels dynamically. No code changes required!
 */
