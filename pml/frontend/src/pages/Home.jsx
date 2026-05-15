import { Link } from "react-router-dom";
import { useState } from "react";

function Home() {
  const [activeTab, setActiveTab] = useState(0);

  const documentTypes = [
    { icon: "📄", name: "Factures", desc: "Extraction automatique des montants et dates" },
    { icon: "🏦", name: "RIB", desc: "Détection IBAN, BIC et coordonnées bancaires" },
    { icon: "🪪", name: "Pièces d'identité", desc: "Lecture des CNI, passeports et permis" },
    { icon: "📋", name: "Formulaires", desc: "Analyse et extraction de tous types de formulaires" },
  ];

  const testimonials = [
    { name: "Marie D.", role: "Comptable", text: "Un gain de temps incroyable ! Plus besoin de saisir manuellement les factures.", rating: 5 },
    { name: "Thomas L.", role: "RH Manager", text: "Parfait pour traiter rapidement les documents des candidats.", rating: 5 },
    { name: "Sophie M.", role: "Entrepreneur", text: "Interface intuitive et résultats ultra-précis. Je recommande !", rating: 5 },
  ];

  const features = [
    {
      icon: "⚡",
      color: "blue",
      title: "Ultra rapide",
      description: "Analyse complète en moins d'une seconde grâce à notre technologie IA avancée",
      stats: "< 1 seconde"
    },
    {
      icon: "🔒",
      color: "purple",
      title: "100% sécurisé",
      description: "Vos données sont chiffrées et jamais stockées sans votre consentement",
      stats: "Chiffrement SSL"
    },
    {
      icon: "🎯",
      color: "green",
      title: "Très précis",
      description: "Intelligence artificielle entraînée sur des millions de documents",
      stats: "95%+ précision"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100">
      {/* Navigation Bar */}
      <nav className="bg-white shadow-sm sticky top-0 z-50 backdrop-blur-lg bg-opacity-90">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg group-hover:scale-110 transition-transform"></div>
            <span className="text-xl font-bold text-gray-800">DocScan</span>
          </Link>
          <div className="hidden md:flex space-x-8 text-gray-600">
            <a href="#home" className="hover:text-blue-600 transition">Accueil</a>
            <a href="#features" className="hover:text-blue-600 transition">Fonctionnalités</a>
            <a href="#documents" className="hover:text-blue-600 transition">Documents</a>
            <a href="#testimonials" className="hover:text-blue-600 transition">Témoignages</a>
          </div>
          <Link
            to="/upload"
            className="hidden md:inline-block px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg hover:shadow-lg transition transform hover:scale-105"
          >
            Commencer
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="max-w-7xl mx-auto px-6 py-20 md:py-32">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="animate-fadeInUp">
            <div className="inline-block px-4 py-2 bg-blue-100 text-blue-600 rounded-full text-sm font-semibold mb-6">
              🚀 Propulsé par l'IA
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Analysez vos documents en <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">1 seconde</span>
            </h1>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Notre système intelligent utilise l'IA pour extraire automatiquement les informations 
              de vos documents (pièces d'identité, RIB, factures, justificatifs) en quelques secondes.
            </p>
            
            {/* Stats en ligne */}
            <div className="flex flex-wrap gap-6 mb-8">
              <div className="flex items-center space-x-2">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <span className="text-xl">✓</span>
                </div>
                <div>
                  <div className="font-bold text-gray-900">95%+</div>
                  <div className="text-sm text-gray-600">Précision</div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-xl">⚡</span>
                </div>
                <div>
                  <div className="font-bold text-gray-900">&lt;1s</div>
                  <div className="text-sm text-gray-600">Vitesse</div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                  <span className="text-xl">🔒</span>
                </div>
                <div>
                  <div className="font-bold text-gray-900">100%</div>
                  <div className="text-sm text-gray-600">Sécurisé</div>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/upload"
                className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg hover:shadow-2xl transition transform hover:scale-105 text-center"
              >
                Commencer gratuitement →
              </Link>
              <a
                href="#features"
                className="px-8 py-4 border-2 border-gray-300 text-gray-700 font-semibold rounded-lg hover:border-blue-400 hover:bg-blue-50 transition text-center"
              >
                En savoir plus
              </a>
            </div>
          </div>
          
          {/* Illustration améliorée */}
          <div className="relative animate-fadeInRight">
            <div className="bg-white rounded-2xl shadow-2xl p-8 border border-gray-200 transform hover:scale-105 transition-transform duration-300">
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg"></div>
                  <div className="flex-1">
                    <div className="h-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full w-32 animate-pulse"></div>
                  </div>
                </div>
                <div className="pl-13">
                  <div className="h-2 bg-gray-300 rounded-full w-40 mb-2"></div>
                  <div className="h-2 bg-gray-200 rounded-full w-32"></div>
                </div>
              </div>
              <div className="mt-8 pt-8 border-t border-gray-200">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm text-gray-600">Classification</span>
                  <span className="text-xs font-bold text-green-600">✓ 95%</span>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-blue-100 rounded flex items-center justify-center text-xs">📄</div>
                    <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-blue-500 to-green-500 w-11/12"></div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-purple-100 rounded flex items-center justify-center text-xs">🏦</div>
                    <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-purple-500 to-pink-500 w-10/12"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Effets de profondeur */}
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-blue-600 rounded-full opacity-20 blur-3xl animate-pulse"></div>
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-purple-600 rounded-full opacity-20 blur-2xl"></div>
          </div>
        </div>
      </section>

      {/* Documents supportés */}
      <section id="documents" className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Documents supportés
            </h2>
            <p className="text-lg text-gray-600">
              DocScan reconnaît et analyse automatiquement tous vos documents
            </p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-6">
            {documentTypes.map((doc, idx) => (
              <div 
                key={idx}
                className="bg-gradient-to-br from-slate-50 to-white p-6 rounded-xl border border-gray-200 hover:shadow-xl hover:scale-105 transition-all duration-300 cursor-pointer group"
              >
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">
                  {doc.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{doc.name}</h3>
                <p className="text-sm text-gray-600">{doc.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section améliorée */}
      <section id="features" className="bg-gradient-to-b from-slate-50 to-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Pourquoi choisir DocScan ?
            </h2>
            <p className="text-lg text-gray-600">
              Une technologie de pointe au service de votre productivité
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, idx) => (
              <div 
                key={idx}
                className="bg-white p-8 rounded-2xl border border-gray-200 hover:shadow-2xl transition-all duration-300 group"
              >
                <div className={`w-16 h-16 bg-${feature.color}-100 rounded-2xl flex items-center justify-center mb-6 text-4xl group-hover:scale-110 transition-transform`}>
                  {feature.icon}
                </div>
                <div className={`inline-block px-3 py-1 bg-${feature.color}-100 text-${feature.color}-600 rounded-full text-xs font-bold mb-3`}>
                  {feature.stats}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comment ça marche */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Comment ça marche ?
            </h2>
            <p className="text-lg text-gray-600">
              3 étapes simples pour analyser vos documents
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white text-3xl font-bold mx-auto mb-6 shadow-lg">
                1
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Uploadez</h3>
              <p className="text-gray-600">Glissez-déposez votre document ou cliquez pour sélectionner</p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center text-white text-3xl font-bold mx-auto mb-6 shadow-lg">
                2
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Analysez</h3>
              <p className="text-gray-600">L'IA extrait automatiquement toutes les informations importantes</p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center text-white text-3xl font-bold mx-auto mb-6 shadow-lg">
                3
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Exportez</h3>
              <p className="text-gray-600">Récupérez les données structurées et exploitez-les</p>
            </div>
          </div>
        </div>
      </section>

      {/* Témoignages */}
      <section id="testimonials" className="bg-gradient-to-b from-slate-50 to-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Ils nous font confiance
            </h2>
            <p className="text-lg text-gray-600">
              Des milliers d'utilisateurs satisfaits
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, idx) => (
              <div 
                key={idx}
                className="bg-white p-8 rounded-2xl border border-gray-200 hover:shadow-xl transition-all duration-300"
              >
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-yellow-400 text-xl">⭐</span>
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic">"{testimonial.text}"</p>
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-bold text-gray-900">{testimonial.name}</div>
                    <div className="text-sm text-gray-600">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div className="text-white">
              <div className="text-5xl font-bold mb-2 animate-countUp">500K+</div>
              <p className="text-blue-100">Documents analysés</p>
            </div>
            <div className="text-white">
              <div className="text-5xl font-bold mb-2">95%</div>
              <p className="text-blue-100">Précision moyenne</p>
            </div>
            <div className="text-white">
              <div className="text-5xl font-bold mb-2">99%</div>
              <p className="text-blue-100">Taux de satisfaction</p>
            </div>
            <div className="text-white">
              <div className="text-5xl font-bold mb-2">24/7</div>
              <p className="text-blue-100">Support disponible</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-3xl p-12 text-center border-2 border-blue-100 shadow-xl">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Prêt à transformer votre gestion documentaire ?
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Rejoignez les milliers d'utilisateurs qui font confiance à DocScan
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/upload"
                className="px-10 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold text-lg rounded-lg hover:shadow-2xl transition transform hover:scale-105"
              >
                Commencer gratuitement →
              </Link>
              <button className="px-10 py-4 bg-white text-gray-700 font-bold text-lg rounded-lg border-2 border-gray-300 hover:border-blue-400 transition">
                Voir une démo
              </button>
            </div>
            <p className="text-sm text-gray-500 mt-6">
              ✓ Aucune carte de crédit requise • ✓ 100% gratuit • ✓ Configuration en 30 secondes
            </p>
          </div>
        </div>
      </section>

      {/* Footer amélioré */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg"></div>
                <span className="text-xl font-bold text-white">DocScan</span>
              </div>
              <p className="text-sm">
                Solution d'analyse documentaire intelligente propulsée par l'IA.
              </p>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-4">Produit</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#features" className="hover:text-white transition">Fonctionnalités</a></li>
                <li><a href="#documents" className="hover:text-white transition">Documents</a></li>
                <li><a href="#" className="hover:text-white transition">Tarifs</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-4">Entreprise</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition">À propos</a></li>
                <li><a href="#" className="hover:text-white transition">Blog</a></li>
                <li><a href="#" className="hover:text-white transition">Carrières</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-4">Légal</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition">Confidentialité</a></li>
                <li><a href="#" className="hover:text-white transition">CGU</a></li>
                <li><a href="#" className="hover:text-white transition">Cookies</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8 text-center">
            <p className="text-sm">&copy; 2026 DocScan. Tous droits réservés. Fait avec ❤️ en France.</p>
          </div>
        </div>
      </footer>

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeInRight {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease-out;
        }

        .animate-fadeInRight {
          animation: fadeInRight 0.8s ease-out 0.2s both;
        }

        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.5;
          }
        }
      `}</style>
    </div>
  );
}

export default Home;