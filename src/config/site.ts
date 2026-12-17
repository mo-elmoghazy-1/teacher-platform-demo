// Teacher details, grades and prices. Edit config/teacher.json, not this file.
import raw from '../../config/teacher.json';

export const site = {
  teacherName: raw.teacher.name,
  subject: raw.teacher.subject,
  grades: raw.grades,
  monthlyPrice: raw.pricing.monthly_egp,
  lessonPrice: raw.pricing.single_lesson_egp,
  instapay: raw.payments.instapay_handle,
  vodafoneCash: raw.payments.vodafone_cash_number,
};

/** Short display name used in headers: "مستر أحمد سالم" -> "أ. أحمد سالم". */
export const shortName = site.teacherName.replace(/^(مستر|الأستاذ|أستاذ)\s+/, 'أ. ');
