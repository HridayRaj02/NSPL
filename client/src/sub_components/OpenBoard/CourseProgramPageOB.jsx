function CourseProgramPageOB() {
  return (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* ================= 10th ================= */}

        <div className="grid lg:grid-cols-2 gap-14 items-center mb-24">
          {/* Left */}

          <div>
            <h1 className="text-5xl font-bold mb-8">10th</h1>

            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold mb-4">
                  NIOS 10th Admission – Open Board 2025 | Study with Flexibility
                </h2>

                <p className="text-gray-700 leading-9 text-lg">
                  Complete your 10th class through NIOS (National Institute of
                  Open Schooling) with offline exams conducted at authorized
                  NIOS centers across India. Study at your own pace and appear
                  for exams in a flexible, student-friendly system recognized by
                  the Government of India. At NeuroSharp Institute, we provide
                  complete support for NIOS Offline exam registration, study
                  materials, and expert guidance so you can successfully pass
                  your 10th board examinations.
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-bold mb-4">
                  BOSSE Open Board – Learn & Appear Exams Online with
                  Flexibility
                </h2>

                <p className="text-gray-700 leading-9 text-lg">
                  BOSSE (Board of Open Schooling & Skill Education) offers
                  flexible open schooling with online study support and online
                  examination facilities. Students, working professionals, and
                  school dropouts can complete Secondary, Senior Secondary and
                  Skill Courses at their own pace with recognized certification
                  and career-focused learning.
                </p>
              </div>
            </div>
          </div>

          {/* Right */}

          <div>
            <img
              src="https://images.unsplash.com/photo-1503676382389-4809596d5290?w=900"
              alt=""
              className="rounded-3xl shadow-xl object-cover h-full hover:scale-105 duration-500"
            />
          </div>
        </div>

        {/* ================= 12th ================= */}

        <div className="grid lg:grid-cols-2 gap-14 items-center">
          {/* Image */}

          <div className="order-2 lg:order-1">
            <img
              src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=900"
              alt=""
              className="rounded-3xl shadow-xl object-cover hover:scale-105 duration-500"
            />
          </div>

          {/* Text */}

          <div className="order-1 lg:order-2">
            <h1 className="text-5xl font-bold mb-8">12th</h1>

            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold mb-4">
                  12th with NIOS Open Board at NeuroSharp Center
                </h2>

                <p className="text-gray-700 leading-9 text-lg">
                  NIOS 12th Open Board is a government-recognized open schooling
                  board under the Ministry of Education. It allows students to
                  choose subjects freely, download study material, and appear
                  for On-Demand or scheduled offline examinations, making
                  education flexible and student-friendly. NeuroSharp Center
                  provides complete admission guidance and support for students
                  who want to complete their 12th through NIOS Open Board.
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-bold mb-4">
                  Step Into Success: 12th with BOSSE Open Board
                </h2>

                <p className="text-gray-700 leading-9 text-lg">
                  BOSSE 12th Open Board is a government-recognized open
                  schooling system by the Sikkim Government. It offers flexible
                  Class 12 education with online study materials, a wide range
                  of subjects, skill integration, and open admissions.
                  NeuroSharp Center provides expert guidance and support for
                  students to complete their 12th through BOSSE Open Board.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CourseProgramPageOB;
