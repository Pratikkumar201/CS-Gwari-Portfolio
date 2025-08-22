// app/experience/[id]/page.js
'use client';

import { useParams } from 'next/navigation';

const experiences = [
  {
    id: 'jk-lakshmi',
    title: 'Deputy General Manager – Digital Marketing',
    description: 'Led digital transformation at JK Lakshmi Cement.',
    details: `• GIS-based segmentation with SAP\n• Oversaw digital infrastructure\n• Managed marketing analytics across 5000+ dealers`
  },
  {
    id: 'it-systems',
    title: 'Senior Manager – IT & Systems',
    description: 'Managed enterprise IT systems across multiple states.',
    details: `• Implemented SAP ERP & BI Dashboards\n• Oversaw WAN/LAN infrastructure\n• Automated ETL pipelines`
  }
];

export default function ExperienceDetail() {
  const { id } = useParams();
  const exp = experiences.find(e => e.id === id);

  if (!exp) return <div className="p-6 text-red-500">Experience not found.</div>;

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">{exp.title}</h1>
      <p className="text-gray-700 mb-4">{exp.description}</p>
      <pre className="bg-gray-100 p-4 rounded-md text-gray-800 whitespace-pre-wrap">
        {exp.details}
      </pre>
    </div>
  );
}
