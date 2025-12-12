/**
 * Central export file for all validation schemas
 * Import from here for clean imports: import { loginSchema, bookingSchema } from '@/lib/validations'
 */

// Booking validations
export {
  customerInfoSchema,
  activitySelectionSchema,
  dateTimeSchema,
  guestCountSchema,
  addonsSchema,
  paymentSchema,
  completeBookingSchema,
  validateBookingStep,
  type CustomerInfo,
  type ActivitySelection,
  type DateTime,
  type GuestCount,
  type Addons,
  type Payment,
  type CompleteBooking,
} from './booking';

// Auth validations
export {
  loginSchema,
  registrationSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
  changePasswordSchema,
  updateProfileSchema,
  type Login,
  type Registration,
  type ForgotPassword,
  type ResetPassword,
  type ChangePassword,
  type UpdateProfile,
} from './auth';

// Common validations
export {
  contactFormSchema,
  giftCardSchema,
  activitySchema,
  addonSchema,
  promoCodeSchema,
  feedbackSchema,
  searchSchema,
  formatZodError,
  type ContactForm,
  type GiftCard,
  type Activity,
  type Addon,
  type PromoCode,
  type Feedback,
  type Search,
} from './common';

