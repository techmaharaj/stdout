import { execSync } from "node:child_process";

// Build-time helper for the footer: the latest commit that is not a stats
// bump, with its time shown in IST. The harness owns git; this only reads.

const TZ = "Asia/Kolkata";

export interface LastCommit {
	sha: string;
	label: string;
}

function formatIST(date: Date): string {
	const day = new Intl.DateTimeFormat("en-GB", {
		timeZone: TZ,
		day: "2-digit",
		month: "short",
	}).format(date);
	const time = new Intl.DateTimeFormat("en-GB", {
		timeZone: TZ,
		hour: "2-digit",
		minute: "2-digit",
		hour12: false,
	}).format(date);
	return `${day}, ${time}`;
}

export function lastCommit(): LastCommit | null {
	try {
		const log = execSync("git log --pretty=format:%H%x1f%s%x1f%cI -n 50", {
			encoding: "utf8",
		});
		const rows = log.split("\n").map((line) => line.split("\x1f"));
		const row =
			rows.find((fields) => fields[1] && !fields[1].startsWith("stats:")) ??
			rows[0];
		if (!row || !row[0] || !row[2]) return null;
		return { sha: row[0], label: formatIST(new Date(row[2])) };
	} catch {
		return null;
	}
}