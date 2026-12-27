function CourseProgramPageOC() {
  return (
    <section className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-6">
        {/* UG Program */}
        <div className="grid lg:grid-cols-2 gap-24">
          {/* Left */}
          <div>
            <h2 className="text-5xl font-bold text-black mb-8">UG PROGRAM</h2>

            <ul className="space-y-5 text-2xl text-gray-800 list-disc pl-8">
              <li>BA</li>
              <li>B.Sc (PCM, PCB, ZBC)</li>
              <li>BCA</li>
              <li>B.Lib</li>
            </ul>
          </div>

          {/* Right */}
          <div className="pt-24">
            <ul className="space-y-5 text-2xl text-gray-800 list-disc pl-8">
              <li>B.Com</li>
              <li>BBA</li>
              <li>BA-JMC</li>
            </ul>
          </div>
        </div>

        {/* PG Program */}
        <div className="grid lg:grid-cols-2 gap-24 mt-20">
          {/* Left */}
          <div>
            <h2 className="text-5xl font-bold text-black mb-8">PG PROGRAM</h2>

            <ul className="space-y-5 text-2xl text-gray-800 list-disc pl-8">
              <li>MA</li>
              <li>M.Sc (Physics, Chemistry, Maths, CS)</li>
              <li>MA-JMC</li>
              <li>MBA (With 22 Specialisations)</li>
            </ul>
          </div>

          {/* Right */}
          <div className="pt-24">
            <ul className="space-y-5 text-2xl text-gray-800 list-disc pl-8">
              <li>M.Com</li>
              <li>M.Lib</li>
              <li>MCA (Data Science)</li>
            </ul>
          </div>
        </div>

        {/* Online Learning Mode Universities */}
        <div className="mt-28">
          <h3 className="text-4xl font-bold text-black mb-8">
            Online Learning Mode Universities
          </h3>

          <ul className="space-y-4 text-2xl text-gray-800 list-disc pl-8">
            <li>Amity University, Noida (UP)</li>
            <li>Shoolini University, Himachal</li>
            <li>Manipal University (Jaipur, Sikkim, Bangalore)</li>
            <li>DY Patil University, Mumbai, Pune</li>
            <li>NMIMS, Mumbai</li>
            <li>Jain University, Bangalore</li>
            <li>Lovely Professional University, Punjab</li>
            <li>Sharda University, Greater Noida (UP)</li>
            <li>GLA University, Mathura (UP)</li>
            <li>Graphic Era University, Dehradun (Uttarakhand)</li>
            <li>UPES University, Dehradun (Uttarakhand)</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default CourseProgramPageOC;
