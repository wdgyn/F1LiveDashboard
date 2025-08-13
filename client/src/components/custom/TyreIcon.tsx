export function TyreIcon({ compound }: { compound: string }) {
	const colors: Record<string, string> = {
		S: "#ff2e2e", // red
		M: "#ffd600", // yellow
		H: "#e6e6e6", // white
	};

	const color = colors[compound] || "#888";

	return (
		<svg width="30" height="30" viewBox="0 0 100 100">
			{/* Left arc */}
			<path
				d="M 38,20 A 26,26 0 0,0 38,80"
				fill="none"
				stroke={color}
				strokeWidth="9"

			/>
			{/* Right arc */}
			<path
				d="M 62,20 A 26,26 0 0,1 62,80"
				fill="none"
				stroke={color}
				strokeWidth="9"
			/>
			{/* Tyre compound letter */}
			<text
				x="50"
				y="65"
				textAnchor="middle"
				fontSize="50"
				fontWeight="bold"
				fill={color}
				fontFamily="sans-serif"
			>
				{compound}
			</text>
		</svg>
	);
}
