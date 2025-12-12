import { z } from 'zod';

/**
 * Validation schemas for booking-related forms
 * Using Zod for type-safe runtime validation
 */

// Customer Information Schema
export const customerInfoSchema = z.object({
  name: z.string()
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name must be less than 100 characters')
    .regex(/^[a-zA-Z\s'-]+$/, 'Name can only contain letters, spaces, hyphens, and apostrophes'),
  
  email: z.string()
    .email('Please enter a valid email address')
    .min(5, 'Email must be at least 5 characters')
    .max(255, 'Email must be less than 255 characters')
    .toLowerCase(),
  
  phone: z.string()
    .regex(/^[\d\s()+-]+$/, 'Phone number can only contain digits, spaces, and ()+-')
    .min(10, 'Phone number must be at least 10 digits')
    .max(20, 'Phone number must be less than 20 characters')
    .transform(val => val.replace(/\D/g, '')), // Remove non-digits
  
  specialRequests: z.string()
    .max(500, 'Special requests must be less than 500 characters')
    .optional(),
});

// Activity Selection Schema
export const activitySelectionSchema = z.object({
  activities: z.array(z.object({
    id: z.string(),
    name: z.string(),
    price: z.number().positive(),
    duration: z.number().nonnegative(),
  }))
    .min(1, 'Please select at least one activity')
    .max(5, 'You can select up to 5 activities'),
});

// Date & Time Schema
export const dateTimeSchema = z.object({
  date: z.string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Date must be in YYYY-MM-DD format')
    .refine(
      (date) => {
        const selectedDate = new Date(date);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        return selectedDate >= today;
      },
      { message: 'Date must be today or in the future' }
    ),
  
  time: z.string()
    .regex(/^\d{2}:\d{2}$/, 'Time must be in HH:MM format')
    .refine(
      (time) => {
        const [hours, minutes] = time.split(':').map(Number);
        return hours >= 0 && hours <= 23 && minutes >= 0 && minutes <= 59;
      },
      { message: 'Invalid time format' }
    ),
  
  resource: z.string()
    .min(1, 'Please select a resource')
    .optional(),
});

// Guest Count Schema
export const guestCountSchema = z.object({
  guestCount: z.number()
    .int('Guest count must be a whole number')
    .min(1, 'At least 1 guest is required')
    .max(100, 'Maximum 100 guests allowed'),
});

// Add-ons Selection Schema
export const addonsSchema = z.object({
  addons: z.array(z.object({
    id: z.string(),
    name: z.string(),
    price: z.number().positive(),
    quantity: z.number().int().min(0).max(50),
  }))
    .optional(),
});

// Payment Schema
export const paymentSchema = z.object({
  paymentMethod: z.enum(['card', 'cash', 'online'], {
    errorMap: () => ({ message: 'Please select a payment method' }),
  }),
  
  // Card payment fields (conditional)
  cardNumber: z.string().optional(),
  cardName: z.string().optional(),
  cardExpiry: z.string().optional(),
  cardCvv: z.string().optional(),
  
  // Billing address (optional)
  billingAddress: z.string().max(200).optional(),
  billingCity: z.string().max(100).optional(),
  billingState: z.string().max(100).optional(),
  billingZip: z.string().max(20).optional(),
}).superRefine((data, ctx) => {
  // Validate card fields if payment method is 'card'
  if (data.paymentMethod === 'card') {
    if (!data.cardNumber || !/^\d{13,19}$/.test(data.cardNumber.replace(/\s/g, ''))) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'Please enter a valid card number (13-19 digits)',
        path: ['cardNumber'],
      });
    }
    
    if (!data.cardName || data.cardName.length < 2) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'Please enter the name on card',
        path: ['cardName'],
      });
    }
    
    if (!data.cardExpiry || !/^\d{2}\/\d{2}$/.test(data.cardExpiry)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'Please enter expiry date (MM/YY)',
        path: ['cardExpiry'],
      });
    }
    
    if (!data.cardCvv || !/^\d{3,4}$/.test(data.cardCvv)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'Please enter CVV (3-4 digits)',
        path: ['cardCvv'],
      });
    }
  }
});

// Complete Booking Schema (combines all steps)
export const completeBookingSchema = z.object({
  // Step 1: Customer Info
  customer: customerInfoSchema,
  
  // Step 2: Activities
  activities: activitySelectionSchema.shape.activities,
  
  // Step 3: Date & Time
  bookingDate: dateTimeSchema.shape.date,
  bookingTime: dateTimeSchema.shape.time,
  resource: dateTimeSchema.shape.resource,
  
  // Step 4: Guest Count
  guestCount: guestCountSchema.shape.guestCount,
  
  // Step 5: Add-ons
  addons: addonsSchema.shape.addons,
  
  // Step 6: Payment
  payment: paymentSchema,
  
  // Calculated fields
  subtotal: z.number().positive(),
  tax: z.number().nonnegative(),
  serviceFee: z.number().nonnegative(),
  total: z.number().positive(),
});

// Type exports for TypeScript
export type CustomerInfo = z.infer<typeof customerInfoSchema>;
export type ActivitySelection = z.infer<typeof activitySelectionSchema>;
export type DateTime = z.infer<typeof dateTimeSchema>;
export type GuestCount = z.infer<typeof guestCountSchema>;
export type Addons = z.infer<typeof addonsSchema>;
export type Payment = z.infer<typeof paymentSchema>;
export type CompleteBooking = z.infer<typeof completeBookingSchema>;

// Helper function to format validation errors
export function formatZodError(error: z.ZodError): Record<string, string> {
  const errors: Record<string, string> = {};
  error.errors.forEach((err) => {
    const path = err.path.join('.');
    errors[path] = err.message;
  });
  return errors;
}

// Helper function to validate a step
export function validateBookingStep(
  step: 'customer' | 'activities' | 'datetime' | 'guests' | 'addons' | 'payment',
  data: any
): { success: boolean; errors?: Record<string, string> } {
  let schema;
  
  switch (step) {
    case 'customer':
      schema = customerInfoSchema;
      break;
    case 'activities':
      schema = activitySelectionSchema;
      break;
    case 'datetime':
      schema = dateTimeSchema;
      break;
    case 'guests':
      schema = guestCountSchema;
      break;
    case 'addons':
      schema = addonsSchema;
      break;
    case 'payment':
      schema = paymentSchema;
      break;
    default:
      return { success: false, errors: { general: 'Invalid step' } };
  }
  
  const result = schema.safeParse(data);
  
  if (result.success) {
    return { success: true };
  } else {
    return { success: false, errors: formatZodError(result.error) };
  }
}

