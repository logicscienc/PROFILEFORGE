import React, { useRef, useState, useEffect } from "react";
import gsap from "gsap";

export default function Upload() {
  const uploadRef = useRef(null);
  const [file, setFile] = useState(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        uploadRef.current,
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1, ease: "expo.out" }
      );
    }, uploadRef);

    return () => ctx.revert(); 
  }, []);

  const handleFile = (e) => {
    const selected = e.target.files[0];
    if (selected) {
      setFile(selected);
    }
  };

  return (
    <div
      ref={uploadRef}
      className="panel w-full min-w-0 h-[300px] border border-gray-700 rounded-2xl flex flex-col items-center justify-center text-center cursor-pointer relative overflow-hidden"
    >
      <input
        type="file"
        accept=".pdf,.doc,.docx"
        onChange={handleFile}
        className="absolute inset-0 opacity-0 cursor-pointer"
      />

      {!file ? (
        <>
          <p className="text-white text-lg font-medium">
            Drag & Drop your resume
          </p>
          <p className="text-gray-400 text-sm mt-2">
            or click to upload (PDF, DOC)
          </p>
        </>
      ) : (
        <div className="text-green-400">
          <p className="text-lg font-medium">Uploaded ✓</p>
          <p className="text-sm mt-2">{file.name}</p>
        </div>
      )}
    </div>
  );
}