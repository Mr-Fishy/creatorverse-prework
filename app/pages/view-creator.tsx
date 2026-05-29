import { useEffect, useState } from "react";
import { Link, useParams, type MetaArgs } from "react-router";
import supabase from "~/libs/supabase";

export function meta({ }: MetaArgs) {
  return [
    { title: "Creatoverse" },
    { name: "description", content: "A CodePath prework that lets you view, add, and delete creators from a database!" },
  ];
}

export default function ViewCreator() {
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

  if (!creator)
    return (<p>Loading...</p>);

  return (
    <div>
      <h1>{creator.name}</h1>

      <p>{creator.description}</p>

      <a href={creator.url} target="_blank" rel="noreferrer">Visit Channel</a>

      <br />
      <Link to={`/creators/${creator.id}/edit`}>Edit Creator</Link>
    </div>
  );
}