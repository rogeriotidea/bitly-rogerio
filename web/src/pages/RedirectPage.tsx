// pages/RedirectPage.tsx
import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Logo_Icon from "../assets/Logo_Icon.svg";
import notFoundImage from "../assets/404.png";

import axios from "axios";
const backendUrl = import.meta.env.VITE_BACKEND_URL;
const frontEndUrl = import.meta.env.VITE_FRONTEND_URL;

export default function RedirectPage() {
  const { shortUrl } = useParams();
  const [redirecting, setRedirecting] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const navigate = useNavigate();

  async function getOriginalUrl(shortUrl: string | undefined) {
    try {
      const result = await axios.post(`${backendUrl}/link/getOriginalUrl`, {
        shortUrl,
      });

      if (result.data && result.data.originalUrl) {
        await axios.get(`${backendUrl}/link/registerAccess/${result.data.id}`);
        window.location.href = result.data.originalUrl;
      }
    } catch {
      setRedirecting(false);
      setNotFound(true);
    }
  }

  useEffect(() => {
    getOriginalUrl(shortUrl);
  }, [shortUrl, navigate]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-300">
      {redirecting && (
        <div className="bg-white p-10 rounded-xl shadow-md text-center">
          <div className="flex justify-center mb-6">
            <img src={Logo_Icon} className="w-12 h-12" />
          </div>
          <h1 className="text-xl font-semibold mb-4">Redirecionando...</h1>
          <p className="text-md text-gray-500">
            O link será aberto automaticamente em alguns instantes. <br />
            Não foi redirecionado?{" "}
            <a
              href="#"
              className="text-blue-600 hover:underline"
              id="fallbackLink"
            >
              Acesse aqui
            </a>
          </p>
        </div>
      )}

      {notFound && (
        <div className="bg-white p-10 rounded-xl shadow-md text-center max-w-md">
          <h1 className="text-6xl font-bold text-red-600 mb-4 text-center">
            <img src={notFoundImage} className="mx-auto w-32 h-24" />
          </h1>
          <h2 className="text-xl font-semibold mb-2">Link não encontrado</h2>
          <p className="text-sm text-gray-500">
            O link que você está tentando acessar não existe, foi removido ou é
            uma URL inválida. <br />
            Saiba mais em{" "}
            <a
              href={frontEndUrl}
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              brev.ly
            </a>
          </p>
        </div>
      )}
    </div>
  );
}
