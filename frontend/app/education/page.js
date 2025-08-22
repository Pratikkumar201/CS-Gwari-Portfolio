'use client';
import Navbar
 from "../components/Navbar";
export default function Education() {
  const education = [
    {
      degree: 'Master of Mass Communication/Media Studies',
      institution: 'Kurukshetra University, Haryana',
      year: '2003 - 2005',
    },
    {
      degree: 'Post Graduate Diploma in Journalism',
      institution: 'Bhartiya Vidya Bhavan - Delhi Kendra, Delhi',
      year: '2003 - 2004',
    },
    {
      degree: 'B.Com, Business Administration and Management, General',
      institution: 'Delhi University, Delhi',
      year: '2000 - 2003',
    }
  ];

  return (
    <>
    <Navbar/>
    <section className="bg-[#C1E8FF] rounded-lg shadow-lg max-w-3xl mx-auto p-6 my-8">
      <h2 className="text-3xl font-bold text-center mb-6 text-cyan-700">Education</h2>
      <div className="space-y-6">
        {education.map(({ degree, institution, year }) => (
          <div key={degree} className="border-l-4 border-cyan-500 pl-4">
            <p className="font-semibold text-lg text-gray-900">{degree}</p>
            <p className="text-cyan-700 font-medium">{institution}</p>
            <p className="text-gray-600 italic">{year}</p>
          </div>
        ))}
      </div>
    </section>
    </>
  );
}
