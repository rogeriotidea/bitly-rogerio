import { toast } from "react-toastify";
import copy from "../assets/copy.png";
import trash from "../assets/trash.png";
import { useDeleteLink } from "../hooks/useLinks";

type Props = {
  link: {
    originalUrl: string;
    shortUrl: string;
    id: number;
    totalAccesses: number;
  };
};

const frontEndUrl = import.meta.env.VITE_FRONTEND_URL;

const LinkItem = ({ link }: Props) => {
  const deleteLink = useDeleteLink();

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.info("Link copiado para a área de transferência!", {
      position: "top-right",
    });
  };

  return (
    <div className="p-2 flex flex-col border-b border-gray-300">
      <div className="grid grid-cols-3 items-center">
        <div className="flex flex-col">
          <a
            href={`${frontEndUrl}/${link.shortUrl}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-md text-blue-base hover:underline"
          >
            {frontEndUrl}/{link.shortUrl}
          </a>
          <span className="text-sm text-gray-500">{link.originalUrl}</span>
        </div>

        <div className="text-center">
          <span className="text-gray-500 text-sm">
            {link.totalAccesses ?? 0} acessos
          </span>
        </div>

        <div className="flex justify-end space-x-2">
          <button
            className="cursor-pointer rounded p-2 bg-gray-200 text-white hover:bg-gray-100"
            onClick={() => {
              copyToClipboard(frontEndUrl + "/" + link.shortUrl);
            }}
          >
            <img src={copy} className="w-4 h-4 inline-block" />
          </button>
          <button
            className="cursor-pointer rounded p-2 bg-gray-200 text-white hover:bg-gray-100"
            onClick={() => {
              deleteLink(link.id);
            }}
          >
            <img src={trash} className="w-4 h-4 inline-block" />
          </button>
        </div>
      </div>
    </div>
  );
};
export default LinkItem;
