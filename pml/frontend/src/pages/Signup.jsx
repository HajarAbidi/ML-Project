import { useState } from "react";
import { useNavigate } from "react-router-dom";

const SIGNUP_URL = "/api/signup"; // utiliser chemin relatif pour profiter du proxy dev (ou remplacer par l'URL backend)

export default function Signup() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [organization, setOrganization] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const validate = () => {
    if (!name.trim() || !email.trim() || !password) {
      setError("Veuillez remplir tous les champs requis.");
      return false;
    }
    if (password !== confirm) {
      setError("Les mots de passe ne correspondent pas.");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!validate()) return;
    setLoading(true);
    try {
      const res = await fetch(SIGNUP_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password, organization }),
      });

      if (!res.ok) {
        let msg = `Erreur ${res.status}`;
        try {
          const data = await res.json();
          if (data && data.message) msg = data.message;
          else if (typeof data === 'string' && data.length) msg = data;
        } catch (e) {
          const text = await res.text().catch(() => '');
          if (text) msg = text;
        }
        throw new Error(msg);
      }

      // signup réussi — rediriger vers la page de connexion
      navigate("/");
    } catch (err) {
      // Si la requête réseau échoue (par ex. backend arrêté ou problème CORS), fetch lance souvent une TypeError
      const msg = err && err.message ? err.message : "Erreur lors de l'inscription.";
      if (msg.toLowerCase().includes('failed to fetch') || err instanceof TypeError) {
        setError("Échec de connexion au serveur — vérifiez que le backend tourne et que CORS est activé.");
      } else {
        setError(msg);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-blue-600 via-purple-600 to-purple-700 p-12 flex-col justify-center text-white">
        <h1 className="text-4xl font-bold mb-4">Rejoignez-nous</h1>
        <p className="text-lg text-white/90 leading-relaxed">Créez un compte pour commencer à analyser vos documents en toute sécurité et profiter de toutes les fonctionnalités.</p>
      </div>

      <div className="w-full lg:w-1/2 bg-white flex items-center justify-center p-6 lg:p-12">
        <form onSubmit={handleSubmit} className="w-full max-w-md">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">S'inscrire</h2>
          <p className="text-gray-600 mb-6">Créez un compte pour accéder à l'application.</p>

          {error && <div className="mb-4 text-sm text-red-600">{error}</div>}

          <div className="mb-4">
            <label className="block text-gray-700 font-semibold mb-2">Nom complet</label>
            <input value={name} onChange={(e) => setName(e.target.value)} className="w-full px-4 py-3 border rounded-lg" placeholder="Votre nom complet" required />
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 font-semibold mb-2">Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-4 py-3 border rounded-lg" placeholder="exemple@domaine.com" required />
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 font-semibold mb-2">Organisation (optionnel)</label>
            <input value={organization} onChange={(e) => setOrganization(e.target.value)} className="w-full px-4 py-3 border rounded-lg" placeholder="Nom de l'entreprise" />
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 font-semibold mb-2">Mot de passe</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full px-4 py-3 border rounded-lg" placeholder="Mot de passe" required />
          </div>

          <div className="mb-6">
            <label className="block text-gray-700 font-semibold mb-2">Confirmer le mot de passe</label>
            <input type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} className="w-full px-4 py-3 border rounded-lg" placeholder="Confirmer le mot de passe" required />
          </div>

          <button type="submit" disabled={loading} className="w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg hover:opacity-95">
            {loading ? 'Création en cours...' : "S'inscrire"}
          </button>

          <p className="text-center text-gray-600 text-sm mt-6">
            Déjà un compte ? <a href="/" className="text-blue-600 font-semibold">Se connecter</a>
          </p>
        </form>
      </div>
    </div>
  );
}
