import { CloudUploadIcon } from "lucide-react";
import React, { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { formatSize } from "~/lib/utils";

interface FileUploadProps {
  onFileSelect?: (file: File | null) => void;
}

const FileUpload = ({ onFileSelect }: FileUploadProps) => {
  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      const file = acceptedFiles[0] || null;

      onFileSelect?.(file);
    },
    [onFileSelect]
  );

  const {
    getRootProps,
    getInputProps,
    acceptedFiles,
    isDragActive,
    isDragReject,
  } = useDropzone({
    onDrop,
    multiple: false,
    accept: { "application/pdf": [".pdf"] },
    maxSize: 10 * 1024 * 1024, // 10MB
  });

  const file = acceptedFiles[0] || null;

  return (
    <div
      className={`w-full mx-auto transition-all duration-300 rounded-2xl shadow-lg bg-white/80 backdrop-blur-md border border-gray-100 px-4 py-6 sm:p-8 flex flex-col items-center justify-center cursor-pointer ${isDragActive ? "ring-2 ring-indigo-400 bg-gradient-to-br from-indigo-50 to-white" : ""}`}
    >
      <div {...getRootProps({ className: "w-full" })}>
        <input {...getInputProps()} />
        <div className="space-y-4 w-full">
          {file ? (
            <div
              className="uploader-selected-file flex items-center gap-4 bg-gray-50 rounded-xl p-4 w-full shadow-sm"
              onClick={(e) => e.stopPropagation()}
            >
              <img src="/images/pdf.png" alt="pdf" className="size-10" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-700 truncate max-w-[180px] sm:max-w-xs mx-auto">
                  {file.name}
                </p>
                <p className="text-xs text-gray-500">{formatSize(file.size)}</p>
              </div>
              <button
                className="p-2 rounded-full bg-white border border-gray-200 hover:bg-gray-100 transition"
                onClick={(e) => {
                  e.stopPropagation();
                  onFileSelect?.(null);
                }}
                aria-label="Remove file"
              >
                <img src="/icons/cross.svg" alt="remove" className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center gap-2 py-4">
              <div
                className={`mx-auto w-16 h-16 flex items-center justify-center mb-2 rounded-full bg-gradient-to-br from-indigo-100 to-white ${isDragActive ? "animate-pulse" : ""}`}
              >
                <CloudUploadIcon className="size-10 text-indigo-500" />
              </div>
              <p className="text-base text-gray-700 text-center">
                <span className="font-semibold text-indigo-700">
                  Click to upload
                </span>{" "}
                or drag and drop a file
              </p>
              <p className="text-xs text-gray-500 text-center">
                Supported format:{" "}
                <span className="font-medium text-indigo-700">PDF</span>, Max
                file size:{" "}
                <span className="font-medium text-indigo-700">10MB</span>
              </p>
              {isDragReject && (
                <p className="text-xs text-red-600 text-center">
                  Only PDF files up to 10MB are allowed.
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FileUpload;
