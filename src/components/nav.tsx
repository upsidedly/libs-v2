import Image from "next/image";
import { Input } from "./ui/input";
import { ModeToggle } from "./mode-toggle";

export function Nav({ searchState }: { searchState: (query: string) => void }) {
	return (
		<header className="sticky top-0 z-20 border-b bg-background">
			<div className="mx-auto flex h-16 max-w-screen-2xl items-center gap-3 px-4 sm:px-8">
				<a href="#top" aria-label="Back to top" className="mr-auto shrink-0 rounded-md">
					<Image src="/favicon.svg" alt="" width={32} height={32} />
				</a>
				<Input type="search" aria-label="Search libraries" placeholder="Search libraries" className="min-w-0 max-w-xs" onChange={(event) => searchState(event.target.value)} />
				<ModeToggle className="shrink-0" />
			</div>
		</header>
	)
}
