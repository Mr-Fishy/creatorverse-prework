import { useEffect, useState } from "react";
import { Link, type MetaArgs } from "react-router";
import supabase from "~/libs/supabase";

export function meta({ }: MetaArgs) {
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
    <main>
      <h1>Creatoverse</h1>
      <Link to="/new">Add New Creator</Link>

      <div className="creator-grid">
        {/* TODO: Abstract to CreatorCard */}
        {creators.length > 0 ? (
          creators.map((creator) => (
            <div key={creator.id}>
              <h2>{creator.name}</h2>

              <p>{creator.description}</p>

              <a href={creator.url} target="_blank" rel="noreferrer">Visit Channel</a>

              <Link to={`/creators/${creator.id}`}>View Details</Link>
            </div>
          ))
        ) : (
          <p>No creators found. Add some!</p>
        )}
      </div>
    </main>
  );
}
