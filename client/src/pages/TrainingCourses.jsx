import { Link } from "react-router-dom";

const courses = [
  {
    title: "Video Editing",
    description: "Master professional video editing, motion graphics, and post-production techniques.",
    image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Data Analyst",
    description: "Learn Excel, SQL, Power BI, and Python to turn data into clear business insights.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Graphic Design",
    description: "Build practical design skills for branding, social media, print, and digital campaigns.",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "O Level",
    description: "Develop essential computer knowledge through an industry-recognised O Level course.",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Tally Prime",
    description: "Learn accounting, GST, inventory, and payroll workflows using Tally Prime.",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Advanced Excel",
    description: "Work confidently with formulas, dashboards, pivot tables, and reporting tools.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Basic Computer",
    description: "Start with the computer fundamentals needed for study, work, and daily tasks.",
    image: "https://images.unsplash.com/photo-1516321165247-4aa89a48be28?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Advanced Python",
    description: "Advance your Python expertise with automation, data tools, and real-world projects.",
    image: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Core Python",
    description: "Learn Python fundamentals and build a strong programming foundation from scratch.",
    image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=900&q=80",
  },
];

function TrainingCourses() {
  return (
    <section className="bg-slate-50 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <nav aria-label="Breadcrumb" className="mb-10 text-sm text-slate-500">
          <Link to="/" className="transition hover:text-[#cf2e24]">Home</Link>
          <span className="mx-2">/</span>
          <span className="font-medium text-slate-700">Training Course</span>
        </nav>

        <header className="mb-12 max-w-2xl">
          <p className="mb-3 font-semibold uppercase tracking-[0.2em] text-[#cf2e24]">Build your future</p>
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">Training Courses</h1>
          <div className="mt-5 h-1 w-20 rounded-full bg-[#cf2e24]" />
          <p className="mt-6 text-lg leading-8 text-slate-600">
            Practical, career-focused courses designed to help you gain skills that employers value.
          </p>
        </header>

        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => (
            <article key={course.title} className="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 transition duration-300 hover:-translate-y-1 hover:shadow-xl">
              <div className="h-52 overflow-hidden bg-slate-200">
                <img
                  src={course.image}
                  alt={course.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <h2 className="text-2xl font-bold text-slate-900">{course.title}</h2>
                <p className="mt-3 min-h-12 text-sm leading-6 text-slate-600">{course.description}</p>
                <Link
                  to="#"
                  className="mt-6 inline-flex items-center gap-2 font-semibold text-[#cf2e24] transition group-hover:gap-3"
                >
                  Explore course <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 flex justify-center" aria-label="Course pagination">
          <span className="flex h-10 w-10 items-center justify-center rounded-md bg-[#cf2e24] font-semibold text-white">1</span>
          <button type="button" className="ml-2 flex h-10 w-10 items-center justify-center rounded-md border border-slate-300 bg-white font-semibold text-slate-700 transition hover:border-[#cf2e24] hover:text-[#cf2e24]">2</button>
          <button type="button" aria-label="Next page" className="ml-2 flex h-10 w-10 items-center justify-center rounded-md border border-slate-300 bg-white text-xl text-slate-700 transition hover:border-[#cf2e24] hover:text-[#cf2e24]">→</button>
        </div>
      </div>
    </section>
  );
}

export default TrainingCourses;
