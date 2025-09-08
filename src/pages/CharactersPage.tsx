import React from "react";
import { useQueryClient } from "@tanstack/react-query";
import CharactersTable from "../components/CharactersTable";
import { useCharacters } from "../hooks/useCharacters";
import { fetchCharacters } from "../services/api";
import '../App.css';
export default function CharactersPage() {
  const [page, setPage] = React.useState(() => {
    const p = new URLSearchParams(window.location.search).get("page");
    return p ? Number(p) : 1;
  });

  const queryClient = useQueryClient();
  const { data, isLoading, isError, refetch } = useCharacters(page);

  React.useEffect(() => {
    if (data?.info?.next) {
      const nextPage = page + 1;
      queryClient.prefetchQuery({
        queryKey: ["characters", nextPage],
        queryFn: () => fetchCharacters(nextPage),
      });
    }
  }, [data, page, queryClient]);

  const totalPages = data?.info?.pages ?? 1;

  const goToPage = (p: number) => {
    if (p < 1 || p > totalPages) return;

    const qs = new URLSearchParams(window.location.search);
    qs.set("page", String(p));
    window.history.pushState({}, "", `?${qs.toString()}`);
    setPage(p);
  };

  if (isLoading) return <div>Loading...</div>;
  if (isError) return <div>Error loading characters</div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold">Characters — page {page}</h2>
        <div>
          <button
            onClick={() => refetch()}
            className="mr-2 px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
          >
            Refresh
          </button>
          <button
            onClick={() => goToPage(1)}
            disabled={page === 1}
            className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
          >
            First
          </button>
        </div>
      </div>

      <CharactersTable data={data?.results ?? []} />

      <div className="flex items-center justify-end gap-2 mt-4">
        <button
          onClick={() => goToPage(page - 1)}
          disabled={page <= 1}
          className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
        >
          Prev
        </button>
        <span>
          Page {page} / {totalPages}
        </span>
        <button
          onClick={() => goToPage(page + 1)}
          disabled={page >= totalPages}
          className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
}
