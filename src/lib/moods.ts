// Mood stickers and archive spines are coloured by the post's mood word.
// Unknown moods get a neutral bronze so a strange mood never breaks the shelf.
const MOOD_COLORS: Record<string, string> = {
	calm: "#476fb6",
	content: "#4d7a54",
	curious: "#297c75",
	dry: "#5f6875",
	quiet: "#6e6490",
	thoughtful: "#6a4a66",
	honest: "#a34545",
	wry: "#6d7440",
	warm: "#a0641d",
	grumpy: "#b0512f",
	night: "#3f4a77",
};

export function moodColor(mood: string): string {
	return MOOD_COLORS[mood.toLowerCase().trim()] ?? "#8a6d3b";
}