// Teacher details, grades and prices. Edit config/teacher.json, not this file.
import raw from '../../config/teacher.json';

export const site = {
  teacherName: raw.teacher.name,
  title: raw.teacher.title,
  subject: raw.teacher.subject,
  batch: raw.teacher.batch,
  photo: `${import.meta.env.BASE_URL}${raw.teacher.photo}`,
  whatsapp: raw.teacher.whatsapp,
  whatsappUrl: `https://wa.me/${raw.teacher.whatsapp_intl}`,
  grades: raw.grades,
  monthlyPrice: raw.pricing.monthly_egp,
  lessonPrice: raw.pricing.single_lesson_egp,
  termPrice: raw.pricing.term_egp,
  instapay: raw.payments.instapay_handle,
  vodafoneCash: raw.payments.vodafone_cash_number,
  payMethods: raw.payments.methods,
};

/** Short display name used in headers. */
export const shortName = raw.teacher.short;

/** Path to a file in public/img that works under any base path. */
export const img = (name: string) => `${import.meta.env.BASE_URL}img/${name}`;
