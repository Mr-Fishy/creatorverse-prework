import { Link } from "react-router";
import { Button, ButtonLink, ExternalButtonLink } from "./button";

interface CreatorCardProps {
  id: string;
  name: string;
  url: string;
  media?: string;
}

export function CreatorCard({
  id,
  name,
  url,
  media
}: CreatorCardProps) {

  return (
    <div className="flex flex-row justify-between p-6 bg-background-50 border border-background-200 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200">
      {/* Left Side */}
      <div className="flex flex-col gap-4 max-w-[60%]">
        <h2 className="text-2xl font-bold text-text-900 leading-tight">
          {name}
        </h2>

        {media && (
          <img
            src={media}
            alt={`${name}'s avatar or banner`}
            className="w-full max-w-60 aspect-video object-cover rounded-lg border border-background-200"
          />
        )}
      </div>

      {/* Right Side */}
      <div className="flex flex-col gap-3 justify-start items-end">
        <ExternalButtonLink href={url} variant="primary">Visit Channel</ExternalButtonLink>

        <ButtonLink dst={`/creators/${id}`} variant="secondary">View Details</ButtonLink>
      </div>
    </div>
  );
}

export function CreatorGridContainer({
  children
}: { children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full py-8">
      {children}
    </div>
  )
}
