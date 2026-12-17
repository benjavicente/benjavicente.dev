import { createSignal, onSettled } from "solid-js";
import * as Card from "./card";

function createMediaQuery(query: string, serverValue = false) {
	const [matches, setMatches] = createSignal(serverValue);
	onSettled(() => {
		const mediaQueryList = window.matchMedia(query);
		const update = () => setMatches(mediaQueryList.matches);
		update();
		mediaQueryList.addEventListener("change", update);
		return () => mediaQueryList.removeEventListener("change", update);
	});
	return matches;
}

export function Responsive() {
	const isHorizontal = createMediaQuery("(min-width: 768px)");

	return (
		<Card.Root horizontal={isHorizontal()}>
			<Card.Title>Card</Card.Title>
			<Card.Divider />
			<Card.Content>This is the card implemented as above.</Card.Content>
		</Card.Root>
	);
}
