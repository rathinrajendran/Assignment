import axios from "axios";
import type { CharactersApiResponse, Character } from "../types/rick";

const BASE = "https://rickandmortyapi.com/api";

export const fetchCharacters = async (page = 1): Promise<CharactersApiResponse> => {
  const res = await axios.get<CharactersApiResponse>(`${BASE}/character`, {
    params: { page },
  });
  return res.data;
};

export const fetchCharacterById = async (id: number): Promise<Character> => {
  const res = await axios.get<Character>(`${BASE}/character/${id}`);
  return res.data;
};
