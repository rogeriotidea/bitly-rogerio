import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import Error from "./Error";
import { useCreateLink } from "../hooks/useLinks";

type FormData = {
  originalUrl: string;
  shortUrl: string;
};

const FormSchema = z.object({
  originalUrl: z
    .string()
    .url("Informe uma url válida")
    .min(1, "Informe uma url"),
  shortUrl: z
    .string()
    .regex(
      /^[a-z0-9]+$/,
      "Use apenas letras minúsculas e números e sem caracter especial"
    )
    .min(1, "Informe uma url minúscula e sem espaço/caracter especial"),
});

export default function Form() {
  const {
    register,
    handleSubmit,
    reset,

    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(FormSchema),
  });

  const createLink = useCreateLink();

  const onSubmit = async (data: FormData) => {
    await createLink.mutateAsync(data);
    reset();
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="bg-white rounded-lg shadow p-8 flex flex-col gap-4"
    >
      <h2 className="font-bold text-lg">Novo link</h2>

      <div className="flex flex-col gap-1">
        <label className="text-xs text-gray-500">LINK ORIGINAL</label>
        <input
          type="text"
          {...register("originalUrl", { required: true })}
          placeholder="www.exemplo.com.br"
          className="w-full border border-gray-300 rounded-lg p-2 mt-1 text-gray-900 placeholder:text-gray-300"
        />
        {errors.originalUrl && (
          <Error message={errors.originalUrl.message ?? "Campo inválido"} />
        )}
      </div>

      <div>
        <label className="text-xs text-gray-500">LINK ENCURTADO</label>
        <div className="relative">
          <span className="absolute pt-1 left-3 top-1/2 -translate-y-1/2 text-gray-300 text-smselect-none">
            brev.ly/
          </span>
          <input
            type="text"
            {...register("shortUrl", { required: true })}
            placeholder="seulink"
            className="w-full border rounded p-2 mt-1 border-gray-300 rounded-lg text-gray-900 placeholder:text-gray-300 pl-20"
            style={{ paddingLeft: "70px" }}
          />
        </div>
        {errors.shortUrl && (
          <Error message={errors.shortUrl.message ?? "Campo inválido"} />
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="cursor-pointer bg-blue-base hover:bg-blue-dark text-white rounded p-4 text-md rounded-lg disabled:opacity-50"
      >
        {isSubmitting ? "Salvando" : "Salvar link"}
      </button>
    </form>
  );
}
