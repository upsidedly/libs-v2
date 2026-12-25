import type { ReactNode } from "react";
import { featureColumns, versionColumns } from "~/helpers";
import { Table, TableBody, TableHead, TableHeader, TableRow } from "./ui/table";

export function LibrariesTable({ children, headingId }: { children: ReactNode; headingId: string }) {
	return <Table
		containerProps={{
			role: 'region',
			'aria-labelledby': headingId,
			tabIndex: 0,
			className: 'rounded-lg border focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2',
		}}
	>
		<TableHeader className="bg-muted">
			<TableRow className="hover:bg-muted">
				<TableHead scope="col" className="sticky left-0 z-10 border-r bg-muted font-semibold text-foreground">Library</TableHead>
				{[...versionColumns, ...featureColumns].map(([key, label]) => (
					<TableHead scope="col" className="whitespace-nowrap font-semibold" key={key}>{label}</TableHead>
				))}
			</TableRow>
		</TableHeader>
		<TableBody>{children}</TableBody>
	</Table>
}
