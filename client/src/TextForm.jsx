import React, { useState } from 'react';

export default function TextForm({ heading }) {
    const [text, setText] = useState('');

    // Derived state (Better practice: no need for extra useState for counts)
    const charCount = text.length;
    const wordCount = text.trim().split(/\s+/).filter((element) => element.length !== 0).length;

    const handleUpperClick = () => setText(text.toUpperCase());
    const handleLowerClick = () => setText(text.toLowerCase());
    const clearText = () => setText('');

    const copyToClipboard = () => {
        navigator.clipboard.writeText(text);
        alert("Text copied!");
    };

    return (
        <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md">
            <h1 className="text-2xl font-bold text-gray-800 mb-4">{heading}</h1>

            <textarea
                className="w-full p-4 border-2 border-blue-100 rounded-lg focus:border-blue-500 focus:outline-none transition-all"
                value={text}
                onChange={(e) => setText(e.target.value)}
                rows="8"
                placeholder="Paste your text here..."
            ></textarea>

            <div className="flex flex-wrap gap-2 mt-4">
                <button onClick={handleUpperClick} className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">UPPERCASE</button>
                <button onClick={handleLowerClick} className="bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-900 transition">lowercase</button>
                <button onClick={copyToClipboard} className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition">Copy</button>
                <button onClick={clearText} className="border-2 border-red-500 text-red-500 px-4 py-2 rounded-lg hover:bg-red-50 transition">Clear</button>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4">
                <div className="p-4 bg-blue-50 rounded-lg border border-blue-100">
                    <p className="text-sm text-blue-600 font-semibold">Words</p>
                    <p className="text-2xl font-bold">{wordCount}</p>
                </div>
                <div className="p-4 bg-purple-50 rounded-lg border border-purple-100">
                    <p className="text-sm text-purple-600 font-semibold">Characters</p>
                    <p className="text-2xl font-bold">{charCount}</p>
                </div>
            </div>
        </div>
    );
}