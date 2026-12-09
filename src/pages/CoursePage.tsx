import { Link, useParams } from "react-router"
import { ArrowLeft, ArrowRight, BookOpen, Download, GraduationCap, Plus } from "lucide-react"
import SectionHeading from "../components/SectionHeading"
import { usePageMeta } from "../app/meta"
import { courses } from "../data/catalog"
import { courseSyllabus } from "../data/syllabus"
import { downloadText } from "../lib/download"
import { fa } from "../lib/format"
import NotFoundPage from "./NotFoundPage"

export default function CoursePage() {
  const { courseId } = useParams()
  const course = courses.find((entry) => entry.id === courseId)
  usePageMeta({
    title: course ? course.title : "مسیر پیدا نشد",
    description: course ? `${course.category}؛ ${course.sessions} سرفصل پیشنهادی.` : undefined,
  })
  if (!course) return <NotFoundPage />

  const lessons = courseSyllabus[course.id] ?? []

  return (
    <>
      <Link className="back-link" to="/courses">
        <ArrowRight size={16} />
        همه مسیرها
      </Link>
      <div className="course-detail-hero">
        <div>
          <span className="badge">پیش‌نمایش مسیر آموزشی</span>
          <h1>{course.title}</h1>
          <p>
            یک مسیر پیشنهادی برای تبدیل ابزارهای تازه به تصمیم‌های آموزشی بهتر.
          </p>
          <div className="course-details-meta">
            <span>
              <BookOpen size={17} />
              {fa(course.sessions)} سرفصل پیشنهادی
            </span>
            <span>
              <GraduationCap size={17} />
              سطح مقدماتی
            </span>
          </div>
        </div>
        <picture>
          <source srcSet={course.image.webp} type="image/webp" />
          <img
            src={course.image.src}
            alt={course.image.alt}
            width={course.image.width}
            height={course.image.height}
            loading="lazy"
            decoding="async"
          />
        </picture>
      </div>
      <div className="help-layout">
        <section className="panel syllabus">
          <SectionHeading
            title="در این مسیر چه یاد می‌گیریم؟"
            subtitle="برای هر سرفصل، یک تمرین کاربردی پیشنهاد شده است."
          />
          {lessons.map((lesson, i) => (
            <details key={lesson}>
              <summary>
                <span className="step-number">{fa(i + 1)}</span>
                {lesson}
                <Plus size={16} />
              </summary>
              <p>
                تمرین پیشنهادی: موضوع «{lesson}» را در یکی از درس‌های خود بررسی
                کنید. یک مثال عملی بنویسید، نتیجه را با معیارهای علمی درس مقایسه
                و یک محدودیت یا ریسک احتمالی را ثبت کنید.
              </p>
            </details>
          ))}
        </section>
        <aside className="panel help-aside">
          <span className="icon-tile success">
            <BookOpen />
          </span>
          <h2>یادگیری با انجام دادن</h2>
          <p>
            در حال حاضر سرفصل‌ها و تمرین پیشنهادی در دسترس‌اند؛ محتوای ویدیویی و
            ثبت‌نام هنوز فعال نیست.
          </p>
          <Link to="/tools/lesson" className="button primary">
            یک تمرین عملی شروع کن
            <ArrowLeft size={16} />
          </Link>
          <button
            className="button secondary"
            onClick={() =>
              downloadText(
                course.title,
                lessons.map((lesson, index) => `${index + 1}. ${lesson}`).join("\n"),
              )
            }
          >
            <Download size={16} />
            دریافت سرفصل‌ها
          </button>
        </aside>
      </div>
    </>
  )
}
