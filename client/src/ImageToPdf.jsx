import React, { useState } from 'react';
import axios from 'axios';

export default function ImageToPdf() {
    const [selectedFiles, setSelectedFiles] = useState([]);
    const [loading, setLoading] = useState(false);

    const handleFileChange = (e) => setSelectedFiles([...e.target.files]);

    const handleUpload = async () => {
        if (selectedFiles.length === 0) return alert("Please select images!");

        setLoading(true);
        const formData = new FormData();
        selectedFiles.forEach(file => formData.append("files", file));

        try {
            const response = await axios.post('http://127.0.0.1:8000/api/tools/image-to-pdf', formData, {
                responseType: 'blob',
            });

            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', 'AnyTool_Images.pdf');
            document.body.appendChild(link);
            link.click();
            setLoading(false);
        } catch (error) {
            console.error("Conversion failed", error);
            setLoading(false);
        }
    };

    return (
        <div className="max-w-xl mx-auto mt-10 p-8 bg-white shadow-lg rounded-2xl border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Convert Images to PDF</h2>
            <input
                type="file"
                multiple
                accept="image/*"
                onChange={handleFileChange}
                className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 mb-6"
            />
            <button
                onClick={handleUpload}
                disabled={loading}
                className={`w-full py-3 rounded-lg text-white font-bold transition ${loading ? 'bg-gray-400' : 'bg-blue-600 hover:bg-blue-700'}`}
            >
                {loading ? "Processing..." : "Generate PDF"}
            </button>
        </div>
    );
}