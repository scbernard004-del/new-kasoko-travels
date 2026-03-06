
import React, { useState, useRef } from 'react';
import { Upload, Wand2, Download, Image as ImageIcon, Loader2, AlertCircle } from 'lucide-react';
import { useData } from '../context/DataProvider';
import { editImageWithGemini } from '../services/geminiService';

const AIStudio: React.FC = () => {
  const { t } = useData();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 4 * 1024 * 1024) { // 4MB limit
        setError("Image size too large. Please select an image under 4MB.");
        return;
      }
      
      const reader = new FileReader();
      reader.onload = (event) => {
        setSelectedImage(event.target?.result as string);
        setGeneratedImage(null);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGenerate = async () => {
    if (!selectedImage || !prompt) return;

    setIsLoading(true);
    setError(null);

    try {
      // Extract mime type from data URL
      const mimeType = selectedImage.match(/data:([^;]+);/)?.[1] || 'image/jpeg';
      
      const result = await editImageWithGemini(selectedImage, mimeType, prompt);
      
      if (result) {
        setGeneratedImage(result);
      } else {
        setError("Failed to generate image. Please try a different prompt or image.");
      }
    } catch (err) {
      setError("An error occurred while communicating with AI. Please check your API key or try again.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const downloadImage = () => {
    if (generatedImage) {
      const link = document.createElement('a');
      link.href = generatedImage;
      link.download = `kasoko-travels-ai-edit-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 py-12 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center p-3 bg-purple-100 dark:bg-purple-900/30 rounded-full text-purple-600 dark:text-purple-400 mb-4">
            <Wand2 size={32} />
          </div>
          <h1 className="text-4xl font-serif font-bold text-gray-900 dark:text-white mb-4">AI Travel Photo Studio</h1>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Transform your safari memories with magic. Ask the AI to enhance colors, remove objects, or apply artistic styles using Gemini technology.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl overflow-hidden border border-gray-100 dark:border-gray-800">
          <div className="p-8 border-b border-gray-100 dark:border-gray-800">
             {/* Controls */}
             <div className="max-w-3xl mx-auto space-y-6">
                
                {/* Upload Area */}
                {!selectedImage ? (
                  <div 
                    onClick={() => fileInputRef.current?.click()}
                    className="border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-xl p-12 text-center cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 hover:border-brand-400 transition group"
                  >
                    <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-brand-100 text-gray-400 group-hover:text-brand-600 transition">
                       <Upload size={32} />
                    </div>
                    <h3 className="font-bold text-lg text-gray-700 dark:text-gray-200 mb-1">Click to upload a photo</h3>
                    <p className="text-sm text-gray-500">JPG, PNG, WebP up to 4MB</p>
                    <input 
                        type="file" 
                        ref={fileInputRef} 
                        onChange={handleFileSelect} 
                        accept="image/*" 
                        className="hidden" 
                    />
                  </div>
                ) : (
                  <div className="flex flex-col gap-6">
                      {/* Prompt Input */}
                      <div>
                        <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">How should we edit this image?</label>
                        <div className="flex gap-2">
                            <input 
                                type="text" 
                                value={prompt}
                                onChange={(e) => setPrompt(e.target.value)}
                                placeholder="E.g., 'Make it look like sunset', 'Remove the tourists in the background', 'Add a retro film style'"
                                className="flex-1 p-4 border border-gray-300 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-brand-500 focus:outline-none bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100"
                            />
                            <button 
                                onClick={handleGenerate}
                                disabled={isLoading || !prompt}
                                className={`px-8 py-4 rounded-xl font-bold text-white flex items-center gap-2 transition shadow-lg ${
                                    isLoading || !prompt 
                                    ? 'bg-gray-300 cursor-not-allowed' 
                                    : 'bg-gradient-to-r from-purple-600 to-brand-600 hover:from-purple-700 hover:to-brand-700'
                                }`}
                            >
                                {isLoading ? <Loader2 className="animate-spin" /> : <Wand2 size={20} />}
                                {isLoading ? 'Editing...' : 'Generate'}
                            </button>
                        </div>
                        {error && (
                            <div className="mt-3 text-red-600 bg-red-50 dark:bg-red-900/20 px-4 py-2 rounded-lg text-sm flex items-center gap-2">
                                <AlertCircle size={16} /> {error}
                            </div>
                        )}
                      </div>
                  </div>
                )}
             </div>
          </div>

          {/* Canvas / Preview Area */}
          <div className="p-8 bg-gray-50 dark:bg-gray-950 min-h-[500px]">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto h-full">
                
                {/* Original */}
                <div className="flex flex-col h-full">
                    <div className="flex justify-between items-center mb-3 px-1">
                        <span className="font-bold text-gray-500 uppercase text-xs tracking-wider">Original</span>
                        {selectedImage && (
                            <button 
                                onClick={() => { setSelectedImage(null); setGeneratedImage(null); setPrompt(''); }}
                                className="text-xs text-red-500 hover:underline"
                            >
                                Clear
                            </button>
                        )}
                    </div>
                    <div className="bg-gray-200 dark:bg-gray-800 border-2 border-white dark:border-gray-700 rounded-xl shadow-sm flex-1 flex items-center justify-center overflow-hidden h-[400px] relative">
                        {selectedImage ? (
                            <img src={selectedImage} alt="Original" className="w-full h-full object-contain" />
                        ) : (
                            <div className="text-gray-400 flex flex-col items-center">
                                <ImageIcon size={48} className="mb-2 opacity-50" />
                                <p className="text-sm">No image selected</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Result */}
                <div className="flex flex-col h-full">
                    <div className="flex justify-between items-center mb-3 px-1">
                        <span className="font-bold text-brand-600 uppercase text-xs tracking-wider">AI Result</span>
                        {generatedImage && (
                             <button 
                                onClick={downloadImage}
                                className="text-xs text-brand-600 hover:underline flex items-center gap-1 font-bold"
                            >
                                <Download size={14} /> Download
                            </button>
                        )}
                    </div>
                    <div className="bg-gray-200 dark:bg-gray-800 border-2 border-white dark:border-gray-700 rounded-xl shadow-sm flex-1 flex items-center justify-center overflow-hidden h-[400px] relative">
                        {isLoading ? (
                            <div className="flex flex-col items-center text-brand-600">
                                <Loader2 size={48} className="animate-spin mb-4" />
                                <p className="font-bold animate-pulse">Creating magic...</p>
                            </div>
                        ) : generatedImage ? (
                            <img src={generatedImage} alt="AI Generated" className="w-full h-full object-contain" />
                        ) : (
                             <div className="text-gray-400 flex flex-col items-center">
                                <Wand2 size={48} className="mb-2 opacity-50" />
                                <p className="text-sm">Waiting for magic</p>
                            </div>
                        )}
                    </div>
                </div>

             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIStudio;
