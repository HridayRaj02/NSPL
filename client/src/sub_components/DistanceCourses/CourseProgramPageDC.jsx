function CourseProgramPageDC() {
  return (
    <section className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        {/* UG Program */}
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-24">
          {/* Left */}
          <div>
            <h2 className="mb-5 text-3xl font-bold text-black sm:mb-8 sm:text-4xl lg:text-5xl">UG PROGRAM</h2>

            <ul className="list-disc space-y-3 pl-6 text-lg text-gray-800 sm:space-y-5 sm:pl-8 sm:text-xl lg:text-2xl">
              <li>BA</li>
              <li>B.Sc (PCM, PCB, ZBC)</li>
              <li>BCA</li>
              <li>B.Lib</li>
            </ul>
          </div>

          {/* Right */}
          <div className="lg:pt-24">
            <ul className="list-disc space-y-3 pl-6 text-lg text-gray-800 sm:space-y-5 sm:pl-8 sm:text-xl lg:text-2xl">
              <li>B.Com</li>
              <li>BBA</li>
              <li>BA-JMC</li>
            </ul>
          </div>
        </div>

        {/* PG Program */}
        <div className="mt-12 grid gap-8 lg:mt-20 lg:grid-cols-2 lg:gap-24">
          {/* Left */}
          <div>
            <h2 className="mb-5 text-3xl font-bold text-black sm:mb-8 sm:text-4xl lg:text-5xl">PG PROGRAM</h2>

            <ul className="list-disc space-y-3 pl-6 text-lg text-gray-800 sm:space-y-5 sm:pl-8 sm:text-xl lg:text-2xl">
              <li>MA</li>
              <li>M.Sc (Physics, Chemistry, Maths, CS)</li>
              <li>MA-JMC</li>
              <li>MBA (With 22 Specialisations)</li>
            </ul>
          </div>

          {/* Right */}
          <div className="lg:pt-24">
            <ul className="list-disc space-y-3 pl-6 text-lg text-gray-800 sm:space-y-5 sm:pl-8 sm:text-xl lg:text-2xl">
              <li>M.Com</li>
              <li>M.Lib</li>
              <li>MCA (Data Science)</li>
            </ul>
          </div>
        </div>

        {/* Universities */}
        <div className="mt-14 sm:mt-20 lg:mt-28">
          <h3 className="mb-5 text-2xl font-bold text-black sm:mb-8 sm:text-3xl lg:text-4xl">
            Distance Mode Universities
          </h3>

          <ul className="list-disc space-y-3 pl-6 text-lg text-gray-800 sm:space-y-5 sm:pl-8 sm:text-xl lg:text-2xl">
            <li>Suresh Gyan Vihar University, Jaipur</li>
            <li>JNU (Jaipur National University), Jaipur</li>
            <li>Vivekanand Global University (VGU), Jaipur</li>
            <li>Mangalayatan University, Aligarh (UP)</li>
            <li>Subharti University, Meerut (UP)</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default CourseProgramPageDC;
