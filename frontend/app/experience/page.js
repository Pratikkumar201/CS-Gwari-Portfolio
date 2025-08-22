import React from "react";
import Navbar from "../components/Navbar";

function Experience() {
    return (
        <>
            <Navbar />
            <div className="bg-white rounded-lg shadow-sm max-w-3xl mx-auto p-6 my-8 flex items-center justify-center">
                <span className="text-3xl font-bold text-center mb-6 text-cyan-700">Experience</span>
            </div>

            <div className="container grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 px-25 mt-10 p-4 gap-6 w-full mx-auto">
                <div className="bg-[#C1E8FF] rounded-lg shadow-md overflow-hidden flex flex-col">
                    <img
                        src="/csgwari.jpeg"
                        alt="Doordarshan News"
                        className="w-full h-70 object-cover"
                    />
                    <div className="p-4 flex-grow">
                        <h3 className="text-lg font-semibold mb-2">News Editor – Doordarshan News</h3>
                        <p className="text-gray-600 text-sm">
                            Covered reporting, writing, editing, anchoring, and live show production. Led bulletin compilation, special programs, and major live telecasts like elections and budgets.
                        </p>
                    </div>
                    <div className="p-4 pt-0 mt-auto flex justify-end">
                        <button className="text-blue-600 hover:underline font-medium">Know More</button>
                    </div>
                </div>


                <div className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col">
                    <img
                        src="https://via.placeholder.com/400x200?text=BHU"
                        alt="BHU Public Relations"
                        className="w-full h-48 object-cover"
                    />
                    <div className="p-4 flex-grow">
                        <h3 className="text-lg font-semibold mb-2">Asst. Information & Public Relations Officer – Banaras Hindu University</h3>
                        <p className="text-gray-600 text-sm">
                            Handled media relations, press releases, and university publicity. Coordinated with departments to highlight key events and initiatives.
                        </p>
                    </div>
                    <div className="p-4 pt-0 mt-auto flex justify-end">
                        <button className="text-blue-600 hover:underline font-medium">Know More</button>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Experience;
