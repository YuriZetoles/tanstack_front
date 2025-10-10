"use client";

import React from "react";
import { fetchData } from "@/services/api";
import { Table, TableHeader, TableRow, TableHead, TableBody } from "@/components/ui/table";
import { useQuery } from "@tanstack/react-query";
import { Posts } from "@/types/posts";
import ErrorMessage from "@/components/errorMessage";


interface PostProps {
  params: {
    id: string;
  };
}

export default function PostByIdPage({ params }: PostProps) {
  const { id } = (React as unknown as { use: (p: unknown) => { id: string } }).use(params);

  const {
    data: postData,
    isLoading: postIsLoading,
    isError: postIsError,
    error: postError,
  } = useQuery<Posts, Error>({
  queryKey: ["post", id],
    queryFn: async () => {
      if (process.env.NEXT_PUBLIC_SIMULAR_ERRO === "true") {
        throw new Error("Erro simulado ao buscar post.");
      }
      if (process.env.NEXT_PUBLIC_SIMULAR_LOADING === "true") {
        await new Promise((resolve) => setTimeout(resolve, 3000));
      }
      return fetchData<Posts>(`/posts/${id}`, "GET");
    },
  });

  return (
    <div>
      <h1>Listagem de posts</h1>

      {postIsLoading && (
        <ErrorMessage variant="warning" title="Carregando">
          Aguarde, carregando os posts...
        </ErrorMessage>
      )}

      {postIsError && (
        <ErrorMessage variant="error" title="Erro ao buscar posts">
          {postError?.message ?? "Erro desconhecido."}
        </ErrorMessage>
      )}

      {!postIsLoading && !postIsError && (
        <>
          {postData ? (
            <>
              <div className="mb-3 text-sm text-gray-700">Posts encontrados: 1</div>
              <div className="overflow-x-auto rounded-lg border border-gray-200 shadow-sm">
                <Table className="min-w-full table-auto">
                  <TableHeader>
                    <TableRow className="bg-gray-50">
                      <TableHead className="px-4 py-2 text-sm font-medium text-gray-600">ID</TableHead>
                      <TableHead className="px-4 py-2 text-left text-sm font-medium text-gray-600">Título</TableHead>
                      <TableHead className="px-4 py-2 text-left text-sm font-medium text-gray-600">Corpo</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow className="bg-white hover:bg-gray-50">
                      <td className="px-4 py-2 text-sm text-gray-700 border-t border-gray-100">{postData.id}</td>
                      <td className="px-4 py-2 text-sm text-gray-700 border-t border-gray-100">{postData.title}</td>
                      <td className="px-4 py-2 text-sm text-gray-700 border-t border-gray-100">{postData.body}</td>
                    </TableRow>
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