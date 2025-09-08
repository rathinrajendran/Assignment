import { useQuery } from "@tanstack/react-query";
import { fetchCharacters } from "../services/api";
import type { CharactersApiResponse } from "../types/rick";

export const useCharacters = (page: number) => {
  return useQuery<CharactersApiResponse, Error>({
    queryKey: ["characters", page],
    queryFn: () => fetchCharacters(page),
    placeholderData: (prev) => prev,  
    staleTime: 1000 * 60 * 2,    
  });
};
