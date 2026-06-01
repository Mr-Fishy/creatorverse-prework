import { Link } from "react-router";
import { ButtonLink } from "~/components/button";

export default function PageLayout({ children }: {
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="w-full p-8 flex flex-row align-middle">
        <Link to="/">
          <h1 className="text-4xl font-bold">Creatorverse</h1>
        </Link>

        <div className="w-full mt-auto flex flex-row-reverse">
          <ButtonLink dst="/new" variant="secondary">Add New Creator</ButtonLink>
        </div>
      </header>

      <main className="px-8 pb-8 flex-1">
        {children}
      </main>

      <footer className="flex flex-row bg-secondary-50 w-full p-8 text-sm font-semibold">
        <div className="flex flex-col w-full">
          <a href="https://github.com/Mr-Fishy" target="_blank" rel="noreferrer noopener" className="text-primary-600 w-fit">Mr-Fishy</a>
          <p>Built with React, React-Router, and Supabase.</p>
        </div>

        <div className="flex self-end">
          <p>CodePath Prework Project</p>
        </div>
      </footer>
    </div>
  );
}
