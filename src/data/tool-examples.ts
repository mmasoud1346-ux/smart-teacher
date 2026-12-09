/**
 * Ready-made topics lower the blank-page cost of the first run without
 * pretending to be model output: the teacher still edits every field.
 */
export const topicExamples: Record<string, string[]> = {
  lesson: ["چرخه آب و نقش آن در طبیعت", "کسرهای مساوی", "انرژی‌های تجدیدپذیر"],
  content: ["مقدمه‌ای بر فتوسنتز", "نقشه‌خوانی برای پایه ششم", "قصه‌نویسی خلاق"],
  quiz: ["آزمون فصل جریان الکتریکی", "درک مطلب متن ادبی", "اعداد اعشاری"],
  exercise: ["تمرین‌های تنوع زیستی", "نوشتن نامه رسمی", "مساحت شکل‌های مرکب"],
  project: ["پروژه صرفه‌جویی آب مدرسه", "طراحی بازی آموزشی", "کاوش اقلیم محلی"],
  improve: ["بازبینی طرح درس نور", "بهبود آزمون ریاضی", "ویرایش محتوای تاریخ"],
}
