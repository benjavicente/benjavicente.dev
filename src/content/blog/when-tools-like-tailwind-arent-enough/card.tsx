import "./card.css";
import type { JSX } from "@solidjs/web";

export function Root(props: { children: JSX.Element; class?: string; horizontal?: boolean }) {
	return (
		<div
			class={[
				"not-prose card-root mx-auto",
				props.class,
				props.horizontal !== undefined && { "flow-row": props.horizontal, "flow-col": !props.horizontal },
			]}
		>
			{props.children}
		</div>
	);
}

export function Title(props: { children: JSX.Element }) {
	return <h2 class="card-title">{props.children}</h2>;
}

export function Content(props: { children: JSX.Element }) {
	return <p class="card-description">{props.children}</p>;
}

export function Divider(props: { class?: string }) {
	return <div class={["card-divider", props.class]} />;
}
