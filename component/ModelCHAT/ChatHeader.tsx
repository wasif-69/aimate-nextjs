"use client"
import { useState } from "react";

interface pramas{
        ModelObject:ModelData | undefined
    
}

interface time {
    type:string,
    seconds:number,
    nanoseconds:number
}

interface ModelData{
    Goals:string,
    name_model:string,
    style:string,
    type:string,
    dataCreated:time
}

const CHATheader = ({ ModelObject }: pramas) => {
  const [open, setOpen] = useState(false);

  if (!ModelObject) return null;

  return (
  <div className="px-4 my-6">
    <div className="bg-blue-600 text-white rounded-2xl shadow-lg">

      {/* Small Header */}
      <div
        className="flex items-center justify-between px-6 py-4 cursor-pointer"
        onClick={() => setOpen(!open)}
      >
        <h2 className="text-lg font-semibold">
          {ModelObject.name_model}
        </h2>

        <span
          className={`transition-transform duration-300 ${
            open ? "rotate-180" : ""
          }`}
        >
          ▼
        </span>
      </div>

      {/* Collapsible Content */}
      {open && (
        <div className="p-6 pt-0">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

            <div className="bg-white text-gray-800 rounded-xl p-4">
              <p className="text-xs uppercase tracking-wider text-purple-600 font-semibold">
                Goal
              </p>
              <p className="mt-1 font-medium">{ModelObject.Goals}</p>
            </div>

            <div className="bg-white text-gray-800 rounded-xl p-4">
              <p className="text-xs uppercase tracking-wider text-purple-600 font-semibold">
                Style
              </p>
              <p className="mt-1 font-medium">{ModelObject.style}</p>
            </div>

            <div className="bg-white text-gray-800 rounded-xl p-4">
              <p className="text-xs uppercase tracking-wider text-purple-600 font-semibold">
                Type
              </p>
              <p className="mt-1 font-medium">{ModelObject.type}</p>
            </div>

          </div>
        </div>
      )}

    </div>
  </div>
);

};

export default CHATheader;
