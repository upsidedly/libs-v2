import { featureColumns, Library, LinkableString, Status, versionColumns } from "~/helpers";
import { TableCell, TableRow } from "./ui/table";

const statusText = {
	[Status.Yes]: 'Yes',
	[Status.No]: 'No',
	[Status.Partial]: 'Partial',
	[Status.InDev]: 'Dev Version',
	[Status.PartialDev]: 'Partial (Dev Version)',
	[Status.PR]: 'Has a PR',
}

const statusColor = {
	[Status.Yes]: 'text-green-700 dark:text-green-400',
	[Status.No]: 'text-muted-foreground',
	[Status.Partial]: 'text-amber-800 dark:text-amber-300',
	[Status.InDev]: 'text-amber-800 dark:text-amber-300',
	[Status.PartialDev]: 'text-amber-800 dark:text-amber-300',
	[Status.PR]: 'text-amber-800 dark:text-amber-300',
}

function StatusCell({ value }: { value: LinkableString }) {
	const [status, url] = Array.isArray(value) ? value : [value, undefined]
	return <TableCell className={`whitespace-nowrap px-4 py-2.5 ${statusColor[status]}`}>
		{url ? (
			<a href={url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
				{statusText[status]}
			</a>
		) : statusText[status]}
	</TableCell>
}

export function LibraryRow({ library }: { library: Library }) {
	return <TableRow className="group">
		<th scope="row" className="sticky left-0 z-10 whitespace-nowrap border-r bg-background px-4 py-2.5 text-left font-semibold group-hover:bg-muted">
			<a href={library.url} target="_blank" rel="noopener noreferrer" className="hover:underline underline-offset-4">
				{library.name}
			</a>
		</th>
		{versionColumns.map(([key]) => {
			const value = library[key]
			return <TableCell key={key} className="whitespace-nowrap px-4 py-2.5 tabular-nums">
				{Array.isArray(value) ? `${value[0]} stable, ${value[1]} dev` : value ?? '–'}
			</TableCell>
		})}
		{featureColumns.map(([key]) => <StatusCell key={key} value={library[key]} />)}
	</TableRow>
}
