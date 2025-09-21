import {
  useMutation,
  useQuery,
  type UseQueryResult,
} from "@tanstack/react-query";
import axios from "axios";

type CreateLinkProps = {
  originalUrl: string;
  shortUrl: string;
};

type LinkItem = {
  id: number;
  originalUrl: string;
  shortUrl: string;
  totalAccesses: number;
};

type GetLinksResponse = {
  links: LinkItem[];
};

const backendUrl = import.meta.env.VITE_BACKEND_URL;

import { useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";

export function useCreateLink() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ originalUrl, shortUrl }: CreateLinkProps) => {
      await axios.post(`${backendUrl}/link`, {
        originalUrl,
        shortUrl,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["links"] });

      toast.success("Link salvo com sucesso!", {
        position: "bottom-right",
        autoClose: 1000,
      });
    },
    onError: (error) => {
      if (axios.isAxiosError(error) && error.response) {
        toast.error(
          error.response.data.message ?? "Ocorreu um erro ao criar o link",
          {
            position: "bottom-right",
            autoClose: 1000,
          }
        );
      } else {
        toast.error("Ocorreu um erro ao criar o link", {
          position: "bottom-right",
          autoClose: 1000,
        });
      }
    },
  });
}

export function useDeleteLink() {
  const queryClient = useQueryClient();

  return async (id: number) => {
    try {
      if (!window.confirm("Tem certeza que deseja deletar este link?")) {
        return;
      }
      await axios.delete(`${backendUrl}/link/${id}`);
      queryClient.invalidateQueries({ queryKey: ["links"] });
      toast.success("Link deletado com sucesso!", {
        position: "bottom-right",
        autoClose: 1000,
      });
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : String(error);

      toast.error("Ocorreu um erro ao deletar o link. " + errorMessage, {
        position: "bottom-right",
        autoClose: 1000,
      });

      throw error;
    }
  };
}

export async function exportsLinksCSV() {
  try {
    const response = await axios.post(`${backendUrl}/link/export`);

    if (response.data?.reportUrl) {
      const download = await axios.get(response.data.reportUrl, {
        responseType: "blob", // necessário para arquivos binários
      });

      // cria o blob para download
      const url = window.URL.createObjectURL(new Blob([download.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "links.csv"); // nome do arquivo
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    }
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    toast.error("Ocorreu um erro ao baixar o CSV. " + errorMessage, {
      position: "bottom-right",
      autoClose: 1000,
    });
    throw error;
  }
}

export async function listLinks() {
  try {
    const result = await axios.get(`${backendUrl}/link`);

    const { links } = result.data;

    return {
      links,
    };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    alert("Ocorreu um erro ao listar os links. " + errorMessage);
    throw error;
  }
}

export function useListData(): UseQueryResult<GetLinksResponse, Error> {
  return useQuery({
    queryKey: ["links"],
    queryFn: () => listLinks(),
  });
}
