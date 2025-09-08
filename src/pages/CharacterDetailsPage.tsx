import React from "react";
import { useParams, useNavigate } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { fetchCharacterById } from "../services/api";
import { characterRoute } from "../App";

export default function CharacterDetailsPage() {
  const navigate = useNavigate();

  const { characterId } = useParams({ from: characterRoute.id });
  const id = Number(characterId);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["character", id],
    queryFn: () => fetchCharacterById(id),
    enabled: !Number.isNaN(id),
  });

  if (isLoading) return <div>Loading character...</div>;
  if (isError || !data) return <div>Character not found</div>;

  return (
    <div className="block p-4">
      <button
        onClick={() => navigate({ to: "/" })}
        className="mb-4 rounded bg-gray-200 px-3 py-1 hover:bg-gray-300"
      >
        Back
      </button>

      <div className="block">
        <h2 className="text-2xl font-bold mb-2">{data.name}</h2>
        <div className="flex w-100 items-center">
          <img src={data.image} alt={data.name} className="rounded mb-4" />
          <ul className="space-y-1 ps-5">
            <li>
              <strong>Status:</strong> {data.status}
            </li>
            <li>
              <strong>Species:</strong> {data.species}
            </li>
            <li>
              <strong>Gender:</strong> {data.gender}
            </li>
            <li>
              <strong>Origin:</strong> {data.origin.name}
            </li>
            <li>
              <strong>Location:</strong> {data.location.name}
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
