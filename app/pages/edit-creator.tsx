import type { Route } from "./+types/edit-creator";

export function meta({ }: Route.MetaArgs) {
  return [
    { title: "Creatoverse | Edit" },
    { name: "description", content: "A CodePath prework that lets you view, add, and delete creators from a database!" },
  ];
}

export default function ViewCreator() {


  return (
    <div>

    </div>
  );
}
