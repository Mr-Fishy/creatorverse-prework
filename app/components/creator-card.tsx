import { Link } from "react-router";

interface CreatorCardProps {
  id: string;
  name: string;
  url: string;
  media?: string;
}

export default function CreatorCard({
  id,
  name,
  url,
  media
}: CreatorCardProps) {

  return (
    <div key={id} className="flex flex-row shadow bg-sky-900">
      {media ? (
        <div className="flex flex-col">
          <img src={media} />

          <h2 className="text-xl">{name}</h2>
        </div>
      ): (
        <h2 className="text-xl">{name}</h2>
      )}

      <a href={url} target="_blank" rel="noreferrer">Visit Channel</a>

      <Link to={`/creators/${id}`}>View Details</Link>
    </div>
  );
}