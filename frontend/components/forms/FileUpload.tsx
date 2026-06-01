"use client";

import { useState } from "react";

import api from "@/services/api";

export default function FileUpload() {

  const [file, setFile] =
    useState<File | null>(null);

  const handleUpload = async () => {

    if (!file) return;

    const formData = new FormData();

    formData.append("file", file);

    await api.post(
      "/upload",
      formData
    );

    alert("Uploaded");
  };

  return (
    <div className="bg-slate-800 p-6 rounded-xl">

      <input
        type="file"
        onChange={(e) => {

          if (e.target.files) {
            setFile(e.target.files[0]);
          }

        }}
      />

      <button
        onClick={handleUpload}
        className="mt-4 bg-cyan-500 px-4 py-2 rounded"
      >
        Upload
      </button>

    </div>
  );
}