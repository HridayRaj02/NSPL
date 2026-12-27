import { Link } from "react-router-dom";

const courses = [
  {
    title: "Digital Marketing",
    description: "Learn SEO, social media, paid advertising, content, and performance marketing.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Basic Computer Application",
    description: "Develop the computer, internet, and office application skills needed in every workplace.",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Full Stack Development",
    description: "Build modern, end-to-end web applications with practical frontend and backend skills.",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Web Development",
    description: "Design and develop responsive, accessible websites ready for the modern web.",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Graphic Designing",
    description: "Create impactful visual identities, campaign artwork, and polished digital content.",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "App Development",
    description: "Create useful mobile applications and understand the app development lifecycle.",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Professional Accounting",
    description: "Gain job-ready skills in accounts, GST, taxation, payroll, and financial reporting.",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Software Development",
    description: "Learn programming concepts and development practices for a career in software.",
    image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Computer Application",
    description: "Become confident using productivity tools and computer applications in professional work.",
    image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Hardware & Networking",
    description: "Understand computer hardware, troubleshooting, networks, and system administration.",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=80",
  },
];

function JobOrientedCourses() {
  return (
    <section className="bg-slate-50 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <nav aria-label="Breadcrumb" className="mb-10 text-sm text-slate-500">
          <Link to="/" className="transition hover:text-[#cf2e24]">Home</Link>
          <span className="mx-2">/</span>
          <span className="font-medium text-slate-700">Job Oriented Course</span>
        </nav>

        <header className="mb-12 max-w-2xl">
          <p className="mb-3 font-semibold uppercase tracking-[0.2em] text-[#cf2e24]">Launch your career</p>
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">Job Oriented Courses</h1>
          <div className="mt-5 h-1 w-20 rounded-full bg-[#cf2e24]" />
          <p className="mt-6 text-lg leading-8 text-slate-600">
            Explore industry-aligned programs that prepare you with practical skills for in-demand roles.
          </p>
        </header>

        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => (
            <article key={course.title} className="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 transition duration-300 hover:-translate-y-1 hover:shadow-xl">
              <div className="h-52 overflow-hidden bg-slate-200">
                <img src={course.image} alt={course.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
              </div>
              <div className="p-6">
                <h2 className="text-2xl font-bold text-slate-900">{course.title}</h2>
                <p className="mt-3 min-h-12 text-sm leading-6 text-slate-600">{course.description}</p>
                <Link to="#" className="mt-6 inline-flex items-center gap-2 font-semibold text-[#cf2e24] transition group-hover:gap-3">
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

export default JobOrientedCourses;
