import { z } from 'zod';

/** Egyptian mobile: 11 digits starting 010, 011, 012 or 015. Accepts Arabic-Indic digits too. */
export const egyptPhone = z
  .string()
  .trim()
  .transform((v) => v.replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d))).replace(/\s|-/g, ''))
  .pipe(z.string().regex(/^01[0125]\d{8}$/, 'الرقم لازم يبدأ بـ 010 أو 011 أو 012 أو 015 ويكون 11 رقم'));

export const password = z.string().min(8, 'كلمة السر لازم تكون 8 حروف أو أرقام على الأقل').max(72, 'كلمة السر طويلة أوي');

export const signupSchema = z
  .object({
    fullName: z.string().trim().min(6, 'اكتب اسمك بالكامل').max(80),
    phone: egyptPhone,
    parentPhone: egyptPhone,
    grade: z.string().min(1, 'اختار الصف'),
    governorate: z.string().optional(),
    password,
    consent: z.literal(true, { error: 'لازم ولي أمرك يوافق قبل التسجيل' }),
  })
  .refine((v) => v.phone !== v.parentPhone, { path: ['parentPhone'], message: 'رقم ولي الأمر لازم يكون غير رقمك' });

export const loginSchema = z.object({
  phone: egyptPhone,
  password: z.string().min(1, 'اكتب كلمة السر'),
});

/** Turns zod issues into { field: firstMessage } for the form. */
export function fieldErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? 'form');
    out[key] ??= issue.message;
  }
  return out;
}
