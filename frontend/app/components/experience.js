import React from "react";

function Experience() {
    return (
        <>
            <div className="bg-gray-800 shadow-sm mx-auto mt-10 px-2 py-2 flex flex-col items-center justify-center">
                <span className="text-blue-100 font-bold text-3xl text-center">Experience</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 px-5 mt-10 gap-6 w-full mx-auto">
                {/* Card Example */}
                <div className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col">
                    <img
                        src="https://via.placeholder.com/400x200?text=DD+News"
                        alt="Doordarshan News"
                        className="w-full h-48 object-cover"
                    />
                    <div className="p-4 flex-grow">
                        <h3 className="text-lg font-semibold mb-2">News Editor – Doordarshan News</h3>
                        <p className="text-gray-600 text-sm">
                            Spearheaded news reporting, writing, editing, and anchoring for national broadcasts. Led programme production, bulletin compilation, and live telecasts including election coverage and budget specials. Produced and anchored prime time and special shows with a focus on journalistic integrity and audience engagement.
                        </p>
                    </div>
                    <div className="p-4 pt-0 mt-auto flex justify-end">
                        <button className="text-blue-600 hover:underline font-medium">Know More</button>
                    </div>
                </div>


                <div className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col">
                    <img
                        src="https://via.placeholder.com/400x200?text=IT+Infrastructure"
                        alt="IT Systems"
                        className="w-full h-48 object-cover"
                    />
                    <div className="p-4 flex-grow">
                        <h3 className="text-lg font-semibold mb-2">Senior Manager – IT & Systems</h3>
                        <p className="text-gray-600 text-sm">
                            Managed enterprise IT systems across multiple states. Implemented SAP ERP, BI dashboards, ETL processes, and secured WAN/LAN networks for industrial operations.
                        </p>
                    </div>
                    <div className="p-4 pt-0 mt-auto flex justify-end">
                        <button className="text-blue-600 hover:underline font-medium">Know More</button>
                    </div>
                </div>
                <div className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col">
                    <img
                        src="https://via.placeholder.com/400x200?text=IT+Infrastructure"
                        alt="IT Systems"
                        className="w-full h-48 object-cover"
                    />
                    <div className="p-4 flex-grow">
                        <h3 className="text-lg font-semibold mb-2">Senior Manager – IT & Systems</h3>
                        <p className="text-gray-600 text-sm">
                            Managed enterprise IT systems across multiple states. Implemented SAP ERP, BI dashboards, ETL processes, and secured WAN/LAN networks for industrial operations.
                        </p>
                    </div>
                    <div className="p-4 pt-0 mt-auto flex justify-end">
                        <button className="text-blue-600 hover:underline font-medium">Know More</button>
                    </div>
                </div>



                {/* Duplicate or map more cards here */}
            </div>
        </>
    );
}

export default Experience;
