import DownloadSimple from "../assets/DownloadSimple.png";
import Link from "../assets/Link.png";
import { useListData, exportsLinksCSV } from "../hooks/useLinks";
import LinkItem from "./LinkItem";

export default function List() {
  const { data, isLoading } = useListData();

  return (
    <div className="bg-white rounded-lg shadow p-8 flex flex-col">
      <div className="flex justify-between items-center mb-4 border-b pb-4 border-gray-200">
        <h2 className="font-bold text-lg">Meus links</h2>
        <button
          disabled={data?.links?.length === 0}
          className="cursor-pointer bg-gray-200 flex items-center gap-1 text-md text-gray-600 px-2 py-2 rounded-lg disabled:opacity-50"
          onClick={() => {
            exportsLinksCSV();
          }}
        >
          <img src={DownloadSimple} className="w-4 h-4" /> Baixar CSV
        </button>
      </div>

      {isLoading ? (
        <div className="flex justify-center items-center flex-1 py-8">
          <span className="loader border-4 border-gray-200 border-t-blue-500 rounded-full w-8 h-8 animate-spin"></span>
        </div>
      ) : (
        <>
          {data?.links && data.links.length === 0 ? (
            <div className="flex flex-col items-center justify-center flex-1 text-gray-500 gap-2 p-8">
              <img src={Link} className="w-8 h-8" />
              <p className="text-sm">AINDA NÃO EXISTEM LINKS CADASTRADOS</p>
            </div>
          ) : (
            <>
              {data?.links.map((link, i) => (
                <LinkItem key={i} link={link} />
              ))}
            </>
          )}
        </>
      )}
    </div>
  );
}
