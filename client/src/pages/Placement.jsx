import { Link } from "react-router-dom";

const placementPhotos = [
  ["PRIYANI BHATT (1)", "https://neurosharp.in/wp-content/uploads/2025/12/PRIYANI-BHATT-1.jpg"],
  ["PRIYANI BHATT (3)", "https://neurosharp.in/wp-content/uploads/2025/12/PRIYANI-BHATT-3.png"],
  ["PRIYANI BHATT (2)", "https://neurosharp.in/wp-content/uploads/2025/12/PRIYANI-BHATT-2.png"],
  ["Placed student", "https://neurosharp.in/wp-content/uploads/2024/12/placement-photo4-746x1024-1.jpg"],
  ["Placed student", "https://neurosharp.in/wp-content/uploads/2024/12/7-746x1024-1.jpg"],
  ["Placed student", "https://neurosharp.in/wp-content/uploads/2024/12/6-746x1024-1.jpg"],
  ["Placed student", "https://neurosharp.in/wp-content/uploads/2024/12/8-747x1024-1.jpg"],
  ["Placed student", "https://neurosharp.in/wp-content/uploads/2024/12/10-746x1024-1.jpg"],
  ["Placed student", "https://neurosharp.in/wp-content/uploads/2024/12/12-746x1024-1.jpg"],
  ["Placed student", "https://neurosharp.in/wp-content/uploads/2024/12/11-746x1024-1.jpg"],
  ["Placed student", "https://neurosharp.in/wp-content/uploads/2024/12/13-746x1024-1.jpg"],
  ["Placed student", "https://neurosharp.in/wp-content/uploads/2024/12/14-746x1024-1.jpg"],
  ["Placed student", "https://neurosharp.in/wp-content/uploads/2024/12/placement-photo-1-747x1024-1.jpg"],
  ["Placed student", "https://neurosharp.in/wp-content/uploads/2024/12/placement-photo-2-746x1024-1.jpg"],
  ["Placed student", "https://neurosharp.in/wp-content/uploads/2024/12/placement-photo3-746x1024-1.jpg"],
];

function Placement() {
  return (
    <section className="bg-slate-50 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <nav aria-label="Breadcrumb" className="mb-10 text-sm text-slate-500">
          <Link to="/" className="transition hover:text-[#cf2e24]">Home</Link>
          <span className="mx-2">/</span>
          <span className="font-medium text-slate-700">Placement</span>
        </nav>

        <header className="mb-12 text-center">
          <p className="mb-3 font-semibold uppercase tracking-[0.2em] text-[#cf2e24]">Success stories</p>
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">Placement</h1>
          <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-[#cf2e24]" />
        </header>

        <div className="rounded-2xl bg-white px-6 py-9 shadow-sm ring-1 ring-slate-200 sm:px-10 sm:py-12">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">Our Proudly Placed Students</h2>
          <div className="mt-6 max-w-5xl space-y-5 text-base leading-8 text-slate-600 sm:text-lg">
            <p>
              At Neuro Sharp Pvt. Ltd., we go beyond providing education — we build careers. We empower every student with the skills, industry knowledge, and professional confidence needed for a successful future.
            </p>
            <p>
              Our dedicated Placement Cell supports students with resume building, communication practice, mock interviews, and connections to leading companies, so they are ready for real-world job opportunities.
            </p>
            <p>
              Our students have started careers as Android Developers, PHP Developers, Accounts Executives, Software Engineers, and Hardware &amp; Networking Engineers. With <strong className="font-semibold text-slate-900">100% placement assistance</strong>, we help each learner find opportunities that suit their talent, interests, and goals.
            </p>
            <p className="font-semibold text-[#cf2e24]">Your Success is Our Pride.</p>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {placementPhotos.map(([alt, image], index) => (
            <a
              key={image}
              href={image}
              target="_blank"
              rel="noreferrer"
              className="group aspect-[3/4] overflow-hidden rounded-xl bg-slate-200 shadow-sm ring-1 ring-slate-200"
              aria-label={`View placement achievement ${index + 1}`}
            >
              <img src={image} alt={alt} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Placement;
