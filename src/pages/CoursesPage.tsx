import { GraduationCap } from "lucide-react"
import CourseCard from "../components/CourseCard"
import PageHeading from "../components/PageHeading"
import { courses } from "../data/catalog"
import { usePageMeta } from "../app/meta"

export default function CoursesPage() {
  usePageMeta({
    title: "مسیرهای یادگیری",
    description: "مسیرهای پیشنهادی برای استفادهٔ آگاهانه از هوش مصنوعی در آموزش.",
  })
  return (
    <>
      <PageHeading
        eyebrow="آکادمی منویو"
        title="یادگیری امروز، تدریس بهتر فردا"
        description="مسیرهای پیشنهادی برای استفاده آگاهانه از هوش مصنوعی در آموزش."
      />
      <div className="learning-feature">
        <span className="icon-tile brand">
          <GraduationCap size={26} />
        </span>
        <div>
          <h2>از شناخت ابزار تا استفاده مسئولانه</h2>
          <p>
            مسیرها شامل سرفصل و تمرین پیشنهادی‌اند. ویدیو، ثبت‌نام و گواهی
            هنوز ارائه نمی‌شوند.
          </p>
        </div>
        <span className="badge">پیش‌نمایش آکادمی</span>
      </div>
      <div className="courses-grid all-courses">
        {courses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </>
  )
}
