import React from "react";
import InputHeader from "../components/Input/Header";
import UploadSection from "../components/Input/Upload";
import ManualForm from "../components/Input/ManualForm";
import GenerateButton from "../components/Input/GenerateButton";

export default function Input() {
  const handleGenerate = () => {
    console.log("Generate clicked");
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] px-6 md:px-10 pt-20 md:pt-28 pb-16 text-white">
      
      <InputHeader />

      {/* FIXED GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-12 md:mt-16">
        <div className="w-full min-w-0">
          <UploadSection />
        </div>

        <div className="w-full min-w-0">
          <ManualForm />
        </div>
      </div>

      <GenerateButton onClick={handleGenerate} />
    </div>
  );
}
