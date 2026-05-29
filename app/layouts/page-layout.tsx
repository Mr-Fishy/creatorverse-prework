import { Link } from "react-router";

export default function PageLayout({ children }: {
    children: React.ReactNode
}) {

    return (
        <div className="flex flex-col">
            <header className="p-8">
                <Link to="/">
                    <h1 className="text-4xl font-bold">Creatorverse</h1>
                </Link>
            </header>

            <main className="px-8 ">
                {children}
            </main>
        </div>
    );
}