import type { Route } from "./+types/view-creator";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { Button, ButtonLink, ExternalButtonLink } from "~/components/button";

import supabase from "~/libs/supabase";

export function meta({ }: Route.MetaArgs) {
  return [
    { title: "Creatorverse | View" },
    { name: "description", content: "A CodePath prework that lets you view, add, and delete creators from a database!" },
  ];
}

export default function ViewCreator() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [creator, setCreator] = useState<any>(null);

  useEffect(() => {
    const fetchSingleCreator = async () => {
      const { data, error } = await supabase.from("creators").select("*").eq("id", id).single();

      if (error)
        console.error(error);
      else
        setCreator(data);
    }

    fetchSingleCreator();
  }, [id]);

  const handleDelete = async () => {
    const { error } = await supabase.from("creators").delete().eq("id", id);

    if (error)
      console.error(error);

    navigate("/");
  };

  if (!creator)
    return (<p>Loading...</p>);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-row bg-background-50 border border-background-100 rounded-xl shadow-sm p-6">
        <div className="flex flex-col gap-4">
          <h2 className="text-2xl font-medium">{creator.name}</h2>

          <p className="text-sm">{creator.description}</p>

          <ExternalButtonLink href={creator.url}>Visit Channel</ExternalButtonLink>
        </div>

        {creator.imageURL && (
          <div>
            <img
              src={creator.imageURL}
            />
          </div>
        )}
      </div>

      <div className="flex flex-row gap-4">
        <ButtonLink dst={`/creators/${creator.id}/edit`} variant="secondary" className="w-fit">Edit Creator</ButtonLink>
        <Button onClick={handleDelete} variant="danger" className="w-fit">Delete Creator</Button>
      </div>
    </div>
  );
}
