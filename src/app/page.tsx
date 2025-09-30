"use client";

import { Table, TableHeader, TableRow, TableHead, TableBody } from "@/components/ui/table";
import { fetchData } from "@/services/api";
import { useQuery } from "@tanstack/react-query";
import { Posts } from "@/types/posts";
import ErrorMessage from "@/components/errorMessage";

export default function Home() {

  const {
    data: postsData,
    isLoading: postsIsLoading,
    isError: postsIsError,
  error: postsError,
  } = useQuery<Posts[], Error>({
    queryKey: ["listarPostsPaginaInicial"],
    queryFn: async () => {
      if (process.env.NEXT_PUBLIC_SIMULAR_ERRO === "true") {
        throw new Error("Erro simulado ao buscar posts.");
      }
      if (process.env.NEXT_PUBLIC_SIMULAR_LOADING === "true") {
        await new Promise((resolve) => setTimeout(resolve, 3000));
      }
      return fetchData<Posts[]>("/posts", "GET");
    },
  });
  return (
    <div>
      <h1>Listagem de posts</h1>

      {postsIsLoading && (
        <ErrorMessage variant="warning" title="Carregando">
          Aguarde, carregando os posts...
        </ErrorMessage>
      )}

      {postsIsError && (
        <ErrorMessage variant="error" title="Erro ao buscar posts">
          {postsError?.message ?? "Erro desconhecido."}
        </ErrorMessage>
      )}

      {!postsIsLoading && !postsIsError && (
      <>
  {postsData && postsData.length > 0 ? (
        <>
          <div className="mb-3 text-sm text-gray-700">Posts encontrados: {postsData.length}</div>
          <div className="overflow-x-auto rounded-lg border border-gray-200 shadow-sm">
          <Table className="min-w-full table-auto">
            <TableHeader>
            <TableRow className="bg-gray-50">
              <TableHead className="px-4 py-2 text-sm font-medium text-gray-600">ID</TableHead>
              <TableHead className="px-4 py-2 text-left text-sm font-medium text-gray-600">Título</TableHead>
            </TableRow>
            </TableHeader>
            <TableBody>
            {postsData.map((p, idx) => (
              <TableRow
              key={p.id}
              className={idx % 2 === 0 ? "bg-white hover:bg-gray-50" : "bg-gray-50 hover:bg-gray-100"}
              >
              <td className="px-4 py-2 text-sm text-gray-700 border-t border-gray-100">{p.id}</td>
              <td className="px-4 py-2 text-sm text-gray-700 border-t border-gray-100">{p.title}</td>
              </TableRow>
            ))}
            </TableBody>
          </Table>
          </div>
        </>
        ) : (
          <ErrorMessage variant="warning" title="Nenhum post">
            Nenhum post encontrado.
          </ErrorMessage>
        )}
      </>
      )}
    </div>
  );
}
