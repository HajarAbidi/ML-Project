import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // Ici tu peux ajouter l'appel à ton backend pour vérifier les identifiants
    if (email === "admin@cnp.com" && password === "1234") {
      // Connexion réussie, redirection vers Home
      navigate("/home");
    } else {
      alert("Email ou mot de passe incorrect");
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Section - Gradient Purple */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-blue-600 via-purple-600 to-purple-700 p-12 flex-col justify-center relative overflow-hidden">
        {/* Decorative circles */}
        <div className="absolute top-10 right-10 w-40 h-40 bg-white opacity-10 rounded-full"></div>
        <div className="absolute bottom-20 left-10 w-32 h-32 bg-white opacity-5 rounded-full"></div>
        
        <div className="relative z-10">
          <h1 className="text-5xl font-bold text-white mb-6">
            Reconnaissance automatique de documents
          </h1>
          <p className="text-lg text-gray-100 mb-8 leading-relaxed">
            Analysez vos documents (pièces d'identité, RIB, justificatifs) en quelques secondes 
            avec notre système intelligent et sécurisé.
          </p>
          
          <div className="space-y-4">
            <div className="flex items-start">
              <span className="inline-flex items-center justify-center h-8 w-8 rounded-full bg-white bg-opacity-20 mr-4 flex-shrink-0 mt-1">
                <svg className="h-5 w-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </span>
              <p className="text-white text-sm">Analyse rapide et précise</p>
            </div>
            <div className="flex items-start">
              <span className="inline-flex items-center justify-center h-8 w-8 rounded-full bg-white bg-opacity-20 mr-4 flex-shrink-0 mt-1">
                <svg className="h-5 w-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </span>
              <p className="text-white text-sm">Traitement sécurisé des données</p>
            </div>
            <div className="flex items-start">
              <span className="inline-flex items-center justify-center h-8 w-8 rounded-full bg-white bg-opacity-20 mr-4 flex-shrink-0 mt-1">
                <svg className="h-5 w-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </span>
              <p className="text-white text-sm">Résultats instantanés</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Section - White Content */}
      <div className="w-full lg:w-1/2 bg-white flex items-center justify-center p-6 lg:p-12">
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-md"
        >
          <h2 className="text-4xl font-bold text-gray-800 mb-2">Connexion</h2>
          <p className="text-gray-600 mb-8">Bienvenue ! Veuillez vous connecter à votre compte.</p>

          <div className="mb-6">
            <label className="flex items-center text-gray-700 font-semibold mb-3">
              <svg className="h-5 w-5 text-gray-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2.93 5a2 2 0 012.83-2.82l2.84 2.84a2 2 0 010 2.83L5.76 7.93a2 2 0 01-2.83 0L2.93 5z"></path>
                <path d="M13.05 4a2 2 0 012.83 2.83l2.83 2.83a2 2 0 010 2.83l-2.83 2.83a2 2 0 01-2.83 0l-2.83-2.83a2 2 0 010-2.83l2.83-2.83z"></path>
              </svg>
              Email
            </label>
            <input
              type="email"
              placeholder="Entrez votre email"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="mb-6">
            <label className="flex items-center text-gray-700 font-semibold mb-3">
              <svg className="h-5 w-5 text-gray-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
              </svg>
              Mot de passe
            </label>
            <input
              type="password"
              placeholder="Entrez votre mot de passe"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="flex items-center justify-between mb-8">
            <label className="flex items-center text-gray-700">
              <input type="checkbox" className="w-4 h-4 text-blue-600 rounded" />
              <span className="ml-2 text-sm">Se souvenir de moi</span>
            </label>
            <a href="#" className="text-blue-600 hover:text-blue-700 font-semibold text-sm">Mot de passe oublié ?</a>
          </div>

          <button
            type="submit"
            className="w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-purple-700 transition shadow-lg flex items-center justify-center"
          >
            <svg className="h-5 w-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M3 8a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
            </svg>
            Se connecter
          </button>

          <p className="text-center text-gray-600 text-sm mt-6">
            Vous n'avez pas de compte ? <a href="/signup" className="text-blue-600 hover:text-blue-700 font-semibold">S'inscrire</a>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login;
