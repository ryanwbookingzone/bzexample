import { z } from 'zod';

/**
 * Common validation schemas used across the application
 */

// Contact Form Schema
export const contactFormSchema = z.object({
  name: z.string()
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name is too long'),
  
  email: z.string()
    .email('Please enter a valid email address')
    .toLowerCase(),
  
  phone: z.string()
    .regex(/^[\d\s()+-]+$/, 'Invalid phone number')
    .min(10, 'Phone number must be at least 10 digits')
    .optional(),
  
  subject: z.string()
    .min(3, 'Subject must be at least 3 characters')
    .max(200, 'Subject is too long'),
  
  message: z.string()
    .min(10, 'Message must be at least 10 characters')
    .max(2000, 'Message is too long'),
});

// Gift Card Schema
export const giftCardSchema = z.object({
  amount: z.number()
    .positive('Amount must be positive')
    .min(10, 'Minimum amount is $10')
    .max(500, 'Maximum amount is $500'),
  
  recipientName: z.string()
    .min(2, 'Recipient name must be at least 2 characters')
    .max(100, 'Recipient name is too long'),
  
  recipientEmail: z.string()
    .email('Please enter a valid email address')
    .toLowerCase(),
  
  senderName: z.string()
    .min(2, 'Your name must be at least 2 characters')
    .max(100, 'Your name is too long'),
  
  senderEmail: z.string()
    .email('Please enter a valid email address')
    .toLowerCase(),
  
  message: z.string()
    .max(500, 'Message must be less than 500 characters')
    .optional(),
  
  deliveryDate: z.string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Invalid date format')
    .refine(
      (date) => {
        const selectedDate = new Date(date);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        return selectedDate >= today;
      },
      { message: 'Delivery date must be today or in the future' }
    )
    .optional(),
});

// Activity Management Schema (Admin)
export const activitySchema = z.object({
  name: z.string()
    .min(3, 'Activity name must be at least 3 characters')
    .max(100, 'Activity name is too long'),
  
  description: z.string()
    .min(10, 'Description must be at least 10 characters')
    .max(1000, 'Description is too long'),
  
  category: z.enum(['Skating', 'Bowling', 'Arcade', 'Laser Tag', 'Party', 'Other'], {
    errorMap: () => ({ message: 'Please select a valid category' }),
  }),
  
  priceType: z.enum(['per_person', 'per_hour', 'flat'], {
    errorMap: () => ({ message: 'Please select a price type' }),
  }),
  
  basePrice: z.number()
    .positive('Price must be positive')
    .min(1, 'Price must be at least $1')
    .max(10000, 'Price cannot exceed $10,000'),
  
  duration: z.number()
    .int('Duration must be a whole number')
    .nonnegative('Duration cannot be negative')
    .max(480, 'Duration cannot exceed 480 minutes (8 hours)'),
  
  minGuests: z.number()
    .int('Must be a whole number')
    .min(1, 'Minimum guests must be at least 1')
    .max(100, 'Minimum guests cannot exceed 100'),
  
  maxGuests: z.number()
    .int('Must be a whole number')
    .min(1, 'Maximum guests must be at least 1')
    .max(500, 'Maximum guests cannot exceed 500'),
  
  requiresWaiver: z.boolean(),
  
  isActive: z.boolean(),
  
  imageUrl: z.string().url('Please enter a valid URL').optional(),
}).refine((data) => data.maxGuests >= data.minGuests, {
  message: 'Maximum guests must be greater than or equal to minimum guests',
  path: ['maxGuests'],
});

// Add-on Management Schema (Admin)
export const addonSchema = z.object({
  name: z.string()
    .min(2, 'Add-on name must be at least 2 characters')
    .max(100, 'Add-on name is too long'),
  
  description: z.string()
    .min(10, 'Description must be at least 10 characters')
    .max(500, 'Description is too long')
    .optional(),
  
  category: z.enum(['Equipment', 'Food', 'Beverage', 'Extras'], {
    errorMap: () => ({ message: 'Please select a valid category' }),
  }),
  
  price: z.number()
    .positive('Price must be positive')
    .min(0.5, 'Price must be at least $0.50')
    .max(1000, 'Price cannot exceed $1,000'),
  
  requiresQuantity: z.boolean(),
  
  maxQuantity: z.number()
    .int('Must be a whole number')
    .min(1, 'Maximum quantity must be at least 1')
    .max(100, 'Maximum quantity cannot exceed 100')
    .optional(),
  
  isActive: z.boolean(),
  
  imageUrl: z.string().url('Please enter a valid URL').optional(),
});

// Promo Code Schema
export const promoCodeSchema = z.object({
  code: z.string()
    .min(3, 'Promo code must be at least 3 characters')
    .max(20, 'Promo code is too long')
    .regex(/^[A-Z0-9]+$/, 'Promo code must be uppercase letters and numbers only')
    .toUpperCase(),
  
  discountType: z.enum(['percentage', 'fixed'], {
    errorMap: () => ({ message: 'Please select a discount type' }),
  }),
  
  discountValue: z.number()
    .positive('Discount value must be positive'),
  
  minPurchase: z.number()
    .nonnegative('Minimum purchase cannot be negative')
    .optional(),
  
  maxDiscount: z.number()
    .positive('Maximum discount must be positive')
    .optional(),
  
  validFrom: z.string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Invalid date format'),
  
  validUntil: z.string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Invalid date format'),
  
  usageLimit: z.number()
    .int('Must be a whole number')
    .positive('Usage limit must be positive')
    .optional(),
  
  isActive: z.boolean(),
}).refine(
  (data) => {
    if (data.discountType === 'percentage') {
      return data.discountValue >= 1 && data.discountValue <= 100;
    }
    return true;
  },
  {
    message: 'Percentage discount must be between 1 and 100',
    path: ['discountValue'],
  }
).refine(
  (data) => {
    const from = new Date(data.validFrom);
    const until = new Date(data.validUntil);
    return until >= from;
  },
  {
    message: 'Valid until date must be after valid from date',
    path: ['validUntil'],
  }
);

// Customer Feedback Schema
export const feedbackSchema = z.object({
  rating: z.number()
    .int('Rating must be a whole number')
    .min(1, 'Rating must be at least 1')
    .max(5, 'Rating cannot exceed 5'),
  
  category: z.enum(['service', 'facilities', 'activities', 'food', 'other'], {
    errorMap: () => ({ message: 'Please select a category' }),
  }),
  
  comment: z.string()
    .min(10, 'Comment must be at least 10 characters')
    .max(1000, 'Comment is too long'),
  
  name: z.string()
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name is too long')
    .optional(),
  
  email: z.string()
    .email('Please enter a valid email address')
    .optional(),
  
  allowContact: z.boolean().optional(),
});

// Search Schema
export const searchSchema = z.object({
  query: z.string()
    .min(2, 'Search query must be at least 2 characters')
    .max(100, 'Search query is too long'),
  
  category: z.enum(['all', 'bookings', 'customers', 'activities', 'staff'], {
    errorMap: () => ({ message: 'Please select a valid category' }),
  }).optional(),
  
  dateFrom: z.string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Invalid date format')
    .optional(),
  
  dateTo: z.string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Invalid date format')
    .optional(),
});

// Type exports
export type ContactForm = z.infer<typeof contactFormSchema>;
export type GiftCard = z.infer<typeof giftCardSchema>;
export type Activity = z.infer<typeof activitySchema>;
export type Addon = z.infer<typeof addonSchema>;
export type PromoCode = z.infer<typeof promoCodeSchema>;
export type Feedback = z.infer<typeof feedbackSchema>;
export type Search = z.infer<typeof searchSchema>;

// Helper function to format Zod errors
export function formatZodError(error: z.ZodError): Record<string, string> {
  const errors: Record<string, string> = {};
  error.errors.forEach((err) => {
    const path = err.path.join('.');
    errors[path] = err.message;
  });
  return errors;
}

