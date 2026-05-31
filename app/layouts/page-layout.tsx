import { Link } from "react-router";
import { ButtonLink } from "~/components/button";

export default function PageLayout({ children }: {
    children: React.ReactNode
}) {

    return (
        <div className="flex flex-col">
            <header className="w-full p-8 flex flex-row align-middle sticky">
                <Link to="/">
                    <h1 className="text-4xl font-bold">Creatorverse</h1>
                </Link>

                <div className="w-full mt-auto flex flex-row-reverse">
                  <ButtonLink dst="/new" variant="secondary">Add New Creator</ButtonLink>
                </div>
            </header>

            <main className="px-8 ">
                {children}
            </main>
        </div>
    );
}
