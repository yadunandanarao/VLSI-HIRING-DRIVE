import React from "react";
import "./style.css";

export default function App() {
  const skills = {
    RTL: ["Verilog", "SystemVerilog", "CDC", "Lint", "Synthesis"],
    DV: ["UVM", "SV", "Assertions", "Coverage", "AXI"],
    PD: ["ICC2", "STA", "CTS", "PnR", "Floorplanning"],
    PV: ["LEC", "Formal Verification", "Jasper", "Conformal"],
    DFT: ["ATPG", "Scan", "MBIST", "Tessent"],
  };

  return (
    <div className="min-h-screen bg-slate-100 p-5">
      <div className="max-w-6xl mx-auto bg-white shadow-xl rounded-3xl overflow-hidden">
        
        <div className="bg-blue-800 text-white p-8">
          <h1 className="text-4xl font-bold">
            VLSI Experienced Hiring Drive
          </h1>

          <p className="mt-3 text-lg">
            Hiring RTL / DV / PD / PV / DFT Engineers — 5+ Years Experience
          </p>
        </div>

        <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-5">
          <input className="border rounded-xl p-3" placeholder="First Name" />
          <input className="border rounded-xl p-3" placeholder="Surname" />

          <input
            className="border rounded-xl p-3"
            placeholder="E-mail"
            type="email"
          />

          <input
            className="border rounded-xl p-3"
            placeholder="Mobile Number"
          />

          <input
            className="border rounded-xl p-3"
            placeholder="Experience (Years)"
          />

          <select className="border rounded-xl p-3">
            <option>Select Role</option>
            <option>RTL</option>
            <option>DV</option>
            <option>PD</option>
            <option>PV</option>
            <option>DFT</option>
          </select>

          <input
            className="border rounded-xl p-3"
            placeholder="Current Company"
          />

          <input
            className="border rounded-xl p-3"
            placeholder="Notice Period"
          />

          <input
            className="border rounded-xl p-3"
            placeholder="Base Salary"
          />

          <input
            className="border rounded-xl p-3"
            placeholder="Variable Pay"
          />

          <input
            className="border rounded-xl p-3 md:col-span-2"
            placeholder="Bond condition in current company?"
          />

          <input
            className="border rounded-xl p-3"
            placeholder="Expected Salary"
          />

          <input
            className="border rounded-xl p-3"
            placeholder="Preferred Location"
          />

          <input
            className="border rounded-xl p-3"
            placeholder="Current Location"
          />

          <input
            className="border rounded-xl p-3"
            placeholder="Clients Worked"
          />
        </div>

        <div className="px-8 pb-8">
          <h2 className="text-2xl font-semibold mb-5">
            Technical Skills
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {Object.entries(skills).map(([role, items]) => (
              <div
                key={role}
                className="border rounded-2xl p-5 bg-slate-50"
              >
                <h3 className="text-xl font-bold text-blue-800 mb-3">
                  {role}
                </h3>

                <div className="flex flex-wrap gap-3">
                  {items.map((skill) => (
                    <label
                      key={skill}
                      className="flex items-center gap-2 bg-white px-3 py-2 rounded-lg border shadow-sm"
                    >
                      <input type="checkbox" />
                      <span>{skill}</span>
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <button className="w-full bg-blue-700 hover:bg-blue-800 text-white py-4 rounded-2xl text-lg font-semibold">
              Submit Application
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
