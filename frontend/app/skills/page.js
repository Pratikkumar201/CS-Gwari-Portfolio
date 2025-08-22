'use client';
import Navbar from "../components/Navbar";

export default function SkillsPage() {
  const skills = [
    'Media Relations',
    'Crisis Communication',
    'Public Speaking',
    'Event Coordination',
    'Content Creation',
    'Social Media Management',
    'Press Release Writing',
    'Stakeholder Engagement',
    'Brand Management',
    'Photography',
  ];

  return (
    <>
    <Navbar/>
    <section className="bg-[#C1E8FF] rounded-lg shadow-lg max-w-3xl mx-auto p-6 my-8">
      <h2 className="text-3xl font-bold text-center mb-6 text-cyan-700">Skills</h2>
      <ul className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {skills.map((skill) => (
          <li
            key={skill}
            className="bg-cyan-800 text-cyan-200 px-4 py-2 rounded-full text-center font-medium shadow-sm hover:bg-cyan-200 cursor-default"
          >
            {skill}
          </li>
        ))}
      </ul>
    </section>
    </>
  );
}
