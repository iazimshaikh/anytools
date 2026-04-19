import React from 'react';
import { Link } from 'react-router-dom';
// Using Lucide-React icons (npm install lucide-react)
import { FileText, Image as ImageIcon, Type, FileCode, Scissors } from 'lucide-react';

const tools = [
  { id: 'word-count', name: 'Word Counter', desc: 'Count words and chars instantly', icon: <Type />, cat: 'Text', path: '/word-counter' },
  { id: 'img-to-pdf', name: 'Image to PDF', desc: 'Convert images to a single PDF', icon: <ImageIcon />, cat: 'PDF', path: '/image-to-pdf' },
  { id: 'pdf-to-img', name: 'PDF to Image', desc: 'Extract images from your PDF', icon: <FileText />, cat: 'PDF', path: '/pdf-to-image' },
  { id: 'img-to-text', name: 'Image to Text', desc: 'Extract text using OCR', icon: <FileCode />, cat: 'Image', path: '/ocr' },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <header className="text-center mb-12">
        <h1 className="text-5xl font-extrabold text-blue-600 mb-2">AnyTool</h1>
        <p className="text-gray-600 text-lg">Fast, Free, and Secure Online Utilities</p>
      </header>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {tools.map((tool) => (
          <Link to={tool.path} key={tool.id} className="group">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 h-full">
              <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                {tool.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">{tool.name}</h3>
              <p className="text-gray-500 text-sm">{tool.desc}</p>
              <span className="inline-block mt-4 text-xs font-semibold px-2 py-1 bg-gray-100 text-gray-600 rounded">
                {tool.cat}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}