import { useEffect, useState } from "react";
import { Link, type MetaArgs } from "react-router";

import type { Route } from "./+types/home";
import supabase from "~/libs/supabase";
import CreatorCard from "~/components/creator-card";

export function meta({ }: Route.MetaArgs) {
  return [
    { title: "Creatoverse" },
    { name: "description", content: "A CodePath prework that lets you view, add, and delete creators from a database!" },
  ];
}

export default function Home() {
  const [creators, setCreators] = useState<any[]>([]);

  useEffect(() => {
    const fetchCreators = async () => {
      const { data, error } = await supabase.from("creators").select("*");

      if (error)
        console.error("Error fetching creators: ", error);
      else
        setCreators(data || []);
    }

    fetchCreators();
  }, []);

  return (
    <div>
      <Link to="/new">Add New Creator</Link>

      <div className="creator-grid">
        {/* TODO: Abstract to CreatorCard */}
        {creators.length > 0 ? (
          creators.map((creator) => (
            <CreatorCard id={creator.id} name={creator.id} url={creator.url} />
          ))
        ) : (
          <p>No creators found. Add some!</p>
        )}
      </div>
    </div>
  );
}
