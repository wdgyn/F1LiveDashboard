import React, { useEffect, useState } from 'react';
import { type Map, type Driver, type LocationPoint, type TrackMapProps } from "@/types/types.tsx";
import { Bold } from 'lucide-react';


export function TrackMap({ circuitKey, sessionKey, drivers }: TrackMapProps) {
	const [trackMap, setTrackMap] = useState<Map | null>(null);
	const [rotatedPoints, setRotatedPoints] = useState<{ x: number; y: number }[]>([]);
	const [viewBox, setViewBox] = useState<string>('');
	const [center, setCenter] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
	const [driverLocations, setDriverLocations] = useState<LocationPoint[]>([]);

	const degToRad = (deg: number) => (deg * Math.PI) / 180;

	const rotate = (x: number, y: number, angleDeg: number, centerX: number, centerY: number) => {
		const angle = degToRad(angleDeg);
		const cos = Math.cos(angle);
		const sin = Math.sin(angle);

		const dx = x - centerX;
		const dy = y - centerY;

		return {
			x: centerX + dx * cos - dy * sin,
			y: -(centerY + dx * sin + dy * cos), // Flip Y
		};
	};

	useEffect(() => {
		const fetchMap = async () => {
			try {
				const res = await fetch(`https://api.multiviewer.app/api/v1/circuits/${circuitKey}/2025`);
				// const res = await fetch(`https://api.multiviewer.app/api/v1/circuits/2/2025`); //debug
				const data: Map = await res.json();
				setTrackMap(data);
			} catch (error) {
				console.error('Error fetching map:', error);
			}
		};
		fetchMap();
	}, [circuitKey]);

	useEffect(() => {
		if (!trackMap) return;

		const minX = Math.min(...trackMap.x);
		const maxX = Math.max(...trackMap.x);
		const minY = Math.min(...trackMap.y);
		const maxY = Math.max(...trackMap.y);

		const centerX = (minX + maxX) / 2;
		const centerY = (minY + maxY) / 2;
		setCenter({ x: centerX, y: centerY });

		const rotated = trackMap.x.map((x, i) =>
			rotate(x, trackMap.y[i], trackMap.rotation, centerX, centerY)
		);
		setRotatedPoints(rotated);

		const margin = 500;
		const rotatedXs = rotated.map(p => p.x);
		const rotatedYs = rotated.map(p => p.y);
		const newMinX = Math.min(...rotatedXs) - margin;
		const newMaxX = Math.max(...rotatedXs) + margin;
		const newMinY = Math.min(...rotatedYs) - margin;
		const newMaxY = Math.max(...rotatedYs) + margin;

		setViewBox(`${newMinX} ${newMinY} ${newMaxX - newMinX} ${newMaxY - newMinY}`);
	}, [trackMap]);



	//Fetch driver locations
	useEffect(() => {
		if (!sessionKey || drivers.length === 0) return;

		const fetchLocations = async () => {
			const promises = drivers.map(driver => {
				const url = `https://api.openf1.org/v1/location?session_key=9935&driver_number=${driver.driver_number}`;

				return fetch(url)
					.then(res => res.ok ? res.json() : Promise.resolve([]))
					.catch(() => []);
			});

			const results = await Promise.all(promises);

			const locations = drivers
				.map((driver, i) => {
					const data = results[i];
					const point = data?.[data.length - 1];
					return point ? { driver_number: driver.driver_number, x: point.x, y: point.y } : null;
				})
				.filter((p): p is LocationPoint => !!p);

			setDriverLocations(locations);
		};

		fetchLocations();

	}, [sessionKey, drivers]);
	

	if (!trackMap || rotatedPoints.length === 0) {
		return <div className="text-muted-foreground text-sm">Loading track map...</div>;
	}

	return (
		<div className="w-full h-full bg-background text-foreground rounded-xl">
			<svg viewBox={viewBox} width="100%" height="100%">
				{/* Track path */}
				<path
					d={`M ${rotatedPoints.map(p => `${p.x},${p.y}`).join(' L ')}`}
					stroke="gray"
					strokeWidth={100}
					fill="transparent"
				/>


				{/* Manual driver dot*/}
				{/*
				<g>
					<circle
						cx={0}
						cy={0}
						r={150}
						fill="#4781D7"
						stroke="black"
						strokeWidth={20}
					/>
					<text
						x={-300}
						y={-300}
						fontSize={350}
						fontWeight="bold"
						fill="#4781D7"
						fontFamily='sans-serif'
					>
						VER
					</text>
				</g>
				*/}

				{/* Driver dots */}
				{driverLocations.map(location => {
					const driver = drivers.find(d => d.driver_number === location.driver_number);
					if (!driver) return null;

					const rotated = rotate(location.x, location.y, trackMap.rotation, center.x, center.y);

					return (
						<g key={driver.driver_number}>
							<circle
								cx={rotated.x}
								cy={rotated.y}
								r={150}
								fill={`#${driver.team_colour}`}
								stroke="black"
								strokeWidth={20}
							/>
							<text
								x={rotated.x - 300}
								y={rotated.y - 300}
								fontSize={350}
								fontWeight="bold"
								fill={`#${driver.team_colour}`}
								fontFamily='sans-serif'
							>
								{driver.name_acronym}
							</text>
						</g>

					);
				})}
			</svg>
		</div>
	);
}