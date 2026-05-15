import { useState, useRef } from "react";

function Upload() {
  const [files, setFiles] = useState([]);
  const [results, setResults] = useState([]);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const fileInputRef = useRef(null);

  // 📂 Sélection ou drag & drop
  const handleFileSelect = (e) => {
    const selectedFiles = Array.from(e.target.files);
    setFiles([...files, ...selectedFiles]);
    setError(null);
  };

  const handleDragEnter = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFiles = Array.from(e.dataTransfer.files);
    setFiles([...files, ...droppedFiles]);
    setError(null);
  };

  const removeFile = (index) => setFiles(files.filter((_, i) => i !== index));

  // 🚀 Appel backend avec progression
  const handleAnalyze = async () => {
    if (!files.length) {
      setError("Veuillez sélectionner au moins un document");
      return;
    }

    setIsLoading(true);
    setError(null);
    setUploadProgress(0);
    const tempResults = [];

    try {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const formData = new FormData();
        formData.append("file", file);

        // Mise à jour de la progression
        setUploadProgress(Math.round(((i) / files.length) * 100));

        try {
          const res = await fetch("http://localhost:8000/api/analyze/analyze", {
            method: "POST",
            body: formData,
          });

          if (!res.ok) {
            const errorData = await res.json();
            throw new Error(errorData.detail || "Erreur serveur");
          }

          const data = await res.json();
          
          tempResults.push({
            filename: data.filename,
            success: data.success,
            predicted_class: data.classification.predicted_class,
            classification_confidence: (data.classification.confidence * 100).toFixed(2),
            resnet_class: data.classification.resnet_base_class,
            resnet_confidence: (data.classification.resnet_base_confidence * 100).toFixed(2),
            document_type: data.extraction.document_type,
            extracted_data: data.extraction.extracted_data,
            fields_found: data.extraction.fields_found,
            ocr_text: data.ocr.full_text,
            text_length: data.ocr.text_length,
            pages_processed: data.ocr.pages_processed,
          });
          
        } catch (fileError) {
          tempResults.push({
            filename: file.name,
            success: false,
            error: fileError.message,
          });
        }
      }

      setUploadProgress(100);
      setResults(tempResults);
      setFiles([]);

      // Scroll vers les résultats
      setTimeout(() => {
        document.getElementById('results-section')?.scrollIntoView({ 
          behavior: 'smooth',
          block: 'start'
        });
      }, 300);

    } catch (err) {
      setError(err.message);
    } finally {
      setTimeout(() => {
        setIsLoading(false);
        setUploadProgress(0);
      }, 500);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100">
      {/* Navigation Bar */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg"></div>
            <span className="text-xl font-bold text-gray-800">DocScan</span>
          </div>
          <button
            onClick={() => window.location.href = '/'}
            className="text-gray-600 hover:text-gray-900 transition"
          >
            ← Retour à l'accueil
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto px-6 py-12">
        
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            📄 Analysez vos documents
          </h1>
          <p className="text-lg text-gray-600">
            Classification + Extraction automatique avec IA
          </p>
        </div>

        {/* Dropzone */}
        <div
          onDragOver={(e) => e.preventDefault()}
          onDragEnter={handleDragEnter}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current.click()}
          className={`
            relative w-full p-12 border-3 border-dashed rounded-2xl bg-white text-center cursor-pointer mb-8
            transition-all duration-300 transform
            ${isDragging 
              ? 'border-blue-600 bg-blue-50 scale-105 shadow-xl' 
              : 'border-gray-300 hover:border-blue-400 hover:bg-gray-50 hover:shadow-lg'
            }
            ${files.length > 0 ? 'border-green-400 bg-green-50' : ''}
          `}
        >
          {/* Icon animé */}
          <div className={`text-7xl mb-4 transition-transform duration-300 ${isDragging ? 'scale-125' : ''}`}>
            {files.length > 0 ? '✅' : '📁'}
          </div>
          
          <p className="text-xl font-semibold text-gray-700 mb-2">
            {files.length > 0 
              ? `${files.length} fichier${files.length > 1 ? 's' : ''} sélectionné${files.length > 1 ? 's' : ''}`
              : 'Glissez vos fichiers ici ou cliquez pour sélectionner'
            }
          </p>
          <p className="text-sm text-gray-500">
            Formats acceptés: Images (JPG, PNG), PDF
          </p>
          
          <input
            ref={fileInputRef}
            type="file"
            multiple
            onChange={handleFileSelect}
            className="hidden"
            accept="image/*,.pdf"
          />

          {/* Overlay de drag */}
          {isDragging && (
            <div className="absolute inset-0 bg-blue-600 bg-opacity-10 rounded-2xl pointer-events-none"></div>
          )}
        </div>

        {/* Liste des fichiers avec animations */}
        {files.length > 0 && (
          <div className="mb-8 space-y-3">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              📎 Fichiers sélectionnés ({files.length})
            </h3>
            {files.map((file, i) => (
              <div 
                key={i} 
                className="flex justify-between items-center bg-white p-4 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-all duration-200 animate-slideIn"
                style={{ animationDelay: `${i * 50}ms` }}
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg flex items-center justify-center">
                    <span className="text-xl">📄</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">{file.name}</p>
                    <p className="text-xs text-gray-500">{(file.size / 1024).toFixed(2)} KB</p>
                  </div>
                </div>
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    removeFile(i);
                  }}
                  className="px-3 py-1 text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-200"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Bouton d'analyse */}
        <div className="flex justify-center mb-8">
          <button
            onClick={handleAnalyze}
            disabled={isLoading || files.length === 0}
            className={`
              relative px-10 py-4 rounded-xl font-bold text-lg text-white
              transition-all duration-300 transform
              ${isLoading || files.length === 0
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 hover:scale-105 hover:shadow-2xl'
              }
            `}
          >
            {isLoading ? (
              <span className="flex items-center space-x-2">
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>Analyse en cours...</span>
              </span>
            ) : (
              '🔍 Analyser les documents'
            )}
          </button>
        </div>

        {/* Barre de progression */}
        {isLoading && (
          <div className="mb-8 bg-white p-6 rounded-xl border border-gray-200 shadow-lg">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-semibold text-gray-700">Progression</span>
              <span className="text-sm font-bold text-blue-600">{uploadProgress}%</span>
            </div>
            <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-blue-600 to-purple-600 transition-all duration-500 ease-out"
                style={{ width: `${uploadProgress}%` }}
              ></div>
            </div>
            <p className="text-xs text-gray-500 mt-2 text-center">
              Classification + Extraction automatique avec IA...
            </p>
          </div>
        )}

        {/* Erreur globale */}
        {error && (
          <div className="mb-8 p-4 bg-red-50 border-l-4 border-red-500 rounded-lg animate-shake">
            <div className="flex items-start">
              <span className="text-2xl mr-3">⚠️</span>
              <div>
                <p className="font-semibold text-red-800">Erreur</p>
                <p className="text-red-700">{error}</p>
              </div>
            </div>
          </div>
        )}

        {/* Résultats */}
        {results.length > 0 && (
          <div id="results-section" className="space-y-6 animate-fadeIn">
            {/* Header des résultats */}
            <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white p-6 rounded-xl shadow-lg">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                  <span className="text-3xl">✅</span>
                </div>
                <div>
                  <h2 className="text-2xl font-bold">Analyse terminée !</h2>
                  <p className="text-green-100">{results.length} document{results.length > 1 ? 's' : ''} analysé{results.length > 1 ? 's' : ''}</p>
                </div>
              </div>
            </div>

            {/* Cartes de résultats */}
            {results.map((doc, i) => (
              <div 
                key={i} 
                className="bg-white rounded-2xl border border-gray-200 shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
              >
                {/* En-tête du document */}
                <div className="bg-gradient-to-r from-gray-50 to-gray-100 px-6 py-4 border-b border-gray-200">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
                        <span className="text-2xl">📄</span>
                      </div>
                      <div>
                        <p className="text-lg font-bold text-gray-900">{doc.filename}</p>
                        <p className="text-sm text-gray-600">{doc.text_length} caractères • {doc.pages_processed} page(s)</p>
                      </div>
                    </div>
                    {doc.success ? (
                      <span className="px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-bold">
                        ✓ Succès
                      </span>
                    ) : (
                      <span className="px-4 py-2 bg-red-100 text-red-700 rounded-full text-sm font-bold">
                        ✗ Erreur
                      </span>
                    )}
                  </div>
                </div>

                {doc.success ? (
                  <div className="p-6 space-y-6">
                    
                    {/* Classification */}
                    <div className="bg-blue-50 rounded-xl p-5 border border-blue-100">
                      <h3 className="text-lg font-bold text-blue-900 mb-4 flex items-center">
                        <span className="text-2xl mr-2">🏷️</span>
                        Classification
                      </h3>
                      
                      <div className="grid md:grid-cols-2 gap-4 mb-4">
                        <div className="bg-white p-4 rounded-lg border border-blue-200">
                          <p className="text-sm text-gray-600 mb-1">Type détecté (Smart AI)</p>
                          <p className="text-2xl font-bold text-blue-600">{doc.predicted_class}</p>
                          <div className="mt-2 flex items-center">
                            <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden mr-2">
                              <div 
                                className="h-full bg-gradient-to-r from-blue-500 to-green-500 transition-all duration-1000"
                                style={{ width: `${doc.classification_confidence}%` }}
                              ></div>
                            </div>
                            <span className="text-sm font-bold text-blue-600">{doc.classification_confidence}%</span>
                          </div>
                        </div>

                        <div className="bg-white p-4 rounded-lg border border-gray-200">
                          <p className="text-sm text-gray-600 mb-1">ResNet Base</p>
                          <p className="text-xl font-semibold text-gray-700">{doc.resnet_class}</p>
                          <p className="text-sm text-gray-500 mt-1">{doc.resnet_confidence}% confiance</p>
                        </div>
                      </div>
                    </div>

                    {/* Extraction */}
                    <div className="bg-purple-50 rounded-xl p-5 border border-purple-100">
                      <h3 className="text-lg font-bold text-purple-900 mb-4 flex items-center">
                        <span className="text-2xl mr-2">📊</span>
                        Données extraites
                      </h3>
                      
                      <div className="grid md:grid-cols-2 gap-3 mb-4">
                        <div className="bg-white p-3 rounded-lg border border-purple-200">
                          <p className="text-xs text-gray-600">Type de document</p>
                          <p className="text-lg font-bold text-purple-600">{doc.document_type}</p>
                        </div>
                        <div className="bg-white p-3 rounded-lg border border-purple-200">
                          <p className="text-xs text-gray-600">Champs détectés</p>
                          <p className="text-lg font-bold text-purple-600">{doc.fields_found} champs</p>
                        </div>
                      </div>

                      {Object.keys(doc.extracted_data).length > 0 && (
                        <div className="bg-white rounded-lg border border-purple-200 overflow-hidden">
                          <table className="w-full">
                            <tbody>
                              {Object.entries(doc.extracted_data).map(([key, value], idx) => (
                                <tr key={idx} className="border-b last:border-b-0 hover:bg-purple-50 transition-colors">
                                  <td className="px-4 py-3 font-semibold text-gray-700 capitalize w-1/3">
                                    {key.replace(/_/g, ' ')}
                                  </td>
                                  <td className="px-4 py-3 text-gray-900 font-mono text-sm">
                                    {value}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                    </div>

                    {/* OCR */}
                    <div className="bg-green-50 rounded-xl p-5 border border-green-100">
                      <h3 className="text-lg font-bold text-green-900 mb-4 flex items-center">
                        <span className="text-2xl mr-2">📝</span>
                        Texte extrait (OCR)
                      </h3>
                      <div className="bg-white rounded-lg border border-green-200 p-4 max-h-64 overflow-y-auto">
                        <pre className="whitespace-pre-wrap text-sm font-mono text-gray-800 leading-relaxed">
                          {doc.ocr_text}
                        </pre>
                      </div>
                    </div>

                  </div>
                ) : (
                  <div className="p-6">
                    <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-lg">
                      <p className="text-red-800 font-semibold">{doc.error}</p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
          20%, 40%, 60%, 80% { transform: translateX(5px); }
        }

        .animate-slideIn {
          animation: slideIn 0.3s ease-out forwards;
        }

        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out;
        }

        .animate-shake {
          animation: shake 0.5s ease-out;
        }
      `}</style>
    </div>
  );
}

export default Upload;