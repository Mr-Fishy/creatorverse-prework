import type { Route } from "./+types/home";
import { useEffect, useState } from "react";

import supabase from "~/libs/supabase";
import { CreatorCard, CreatorGridContainer } from "~/components/creator-card";

export function meta({ }: Route.MetaArgs) {
  return [
    { title: "Creatorverse" },
    { name: "description", content: "A CodePath prework that lets you view, add, and delete creators from a database!" },
  ];
}

export default function Home() {
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [creators, setCreators] = useState<any[]>([]);

  useEffect(() => {
    const fetchCreators = async () => {
      const { data, error } = await supabase.from("creators").select("*");

      if (error)
        console.error("Error fetching creators: ", error);
      else
        setCreators(data || []);

      setIsLoading(false);
    }

    fetchCreators();
  }, []);

  return (
    <div>
      {isLoading ? (
        <div className="w-full h-full">
          <p>Loading...</p>
        </div>
      ) : (
        <CreatorGridContainer>
          {creators.length > 0 ? (
            creators.map((creator) => (
              <CreatorCard
                key={creator.id}
                id={creator.id}
                name={creator.name}
                url={creator.url}
                media={creator.imageURL}
              />
            ))
          ) : (
            <p>No creators found. Add some!</p>
          )}
        </CreatorGridContainer>
      )}
    </div>
  );
}
