import React, { useEffect, useState } from 'react';
import Api from "../../services/Api.ts";
import { type DriverTimingsProps, type Lap, type Interval, type Position, type Stint, type CarData } from "@/types/types.tsx";
import { TyreIcon } from "@/components/custom/TyreIcon.tsx";


export function DriverTimings({ sessionKey, drivers }: DriverTimingsProps) {
    const [latestLapsByDriver, setLatestLapsByDriver] = useState<Record<number, Lap>>({});
    const [intervals, setIntervals] = useState<Record<number, Interval>>({});
    const [positions, setPositions] = useState<Record<number, number>>({});
    const [stints, setStints] = useState<Record<number, Stint>>({});
    const [carDatas, setCarDatas] = useState<Record<number, CarData>>({});

    useEffect(() => {
        if (!drivers || drivers.length === 0) return;

        Api.fetchLatestLaps(sessionKey)
            .then((res) => res.json())
            .then((data: Lap[]) => {
                const latestByDriver: Record<number, Lap> = {};

                // Keep *latest* lap for each driver
                data.forEach(lap => {
                    const existing = latestByDriver[lap.driver_number];
                    if (!existing || lap.lap_number > existing.lap_number) {
                        latestByDriver[lap.driver_number] = lap;
                    }
                });

                setLatestLapsByDriver(latestByDriver);
            })
            .catch((err) => console.error("(DriverTimings.tsx) Error fetching lap data:", err));
    }, [sessionKey, drivers]);

    useEffect(() => {
        Api.fetchDriverIntervals(sessionKey)
            .then((res) => res.json())
            .then((data: Interval[]) => {
                const map: Record<number, Interval> = {};
                data.forEach((interval) => {
                    map[interval.driver_number] = interval;
                });
                setIntervals(map);
            })
            .catch((err) => console.error("(DriverTimings.tsx) Error fetching interval data:", err));
    }, [sessionKey]);

    useEffect(() => {
        if (!sessionKey) return;

        Api.fetchDriverPositions(sessionKey)
            .then((res) => res.json())
            .then((data: Position[]) => {
                const map: Record<number, number> = {};
                data.forEach((entry) => {
                    map[entry.driver_number] = entry.position;
                });
                setPositions(map);
            })
            .catch((err) => console.error("(DriverTimings.tsx) Error fetching position data:", err));
    }, [sessionKey]);

    const sortedDrivers = [...drivers].sort((a, b) => {
        const posA = positions[a.driver_number] ?? Infinity;
        const posB = positions[b.driver_number] ?? Infinity;
        return posA - posB;
    });

    useEffect(() => {
        Api.fetchStints(sessionKey)
            .then((res) => res.json())
            .then((data: Stint[]) => {
                const map: Record<number, Stint> = {};
                data.forEach((entry) => {
                    map[entry.driver_number] = entry;
                });
                setStints(map);
            })
            .catch((err) => console.error("(DriverTimings.tsx) Error fetching stint data:", err));

    }, [sessionKey]);


    useEffect(() => {
        Api.fetchCars(sessionKey)
            .then((res) => res.json())
            .then((data) => {
                if (!Array.isArray(data)) {
                    throw new Error("(DriverTimings.tsx) car_data is not an array");
                }

                const map: Record<number, CarData> = {};
                data.forEach((entry) => {
                    map[entry.driver_number] = entry;
                });
                setCarDatas(map);
            })
            .catch((err) => console.error("(DriverTimings.tsx) Error fetching car data:", err));
    }, [sessionKey]);


    function getTyreLetter(compound: string): string {
        switch (compound.toUpperCase()) {
            case "SOFT": return "S";
            case "MEDIUM": return "M";
            case "HARD": return "H";
            default: return "?";
        }
    }

    function getTyreColor(compound: string): string {
        switch (compound.toUpperCase()) {
            case "SOFT": return "#ff2d2d";    // red
            case "MEDIUM": return "#ffd700";  // yellow
            case "HARD": return "#e0e0e0";    // white/light gray
            default: return "#aaa";           // fallback
        }
    }




    return (
        <div className="bg-card rounded-xl shadow p-4 overflow-x-auto">
            <table className="min-w text-sm">
                <thead className="bg-muted text-muted-foreground text-left">

                    <tr>
                        <th className="px-10 py-2 border w-5">POS</th>
                        {/* <th className="px-2 py-2 border w-10">Name</th> */}
                        {/* <th className="px-2 py-2 border w-10">No.</th> */}
                        <th className="px-2 py-2 border w-10">Tyres</th>
                        <th className="px-2 py-2 border w-10">DRS</th>
                        <th className="px-2 py-2 border w-21">Gap (Next)</th>
                        <th className="px-2 py-2 border w-21">Gap (to Leader)</th>
                        <th className="px-2 py-2 border w-21 whitespace-nowrap">Sector 1</th>
                        <th className="px-2 py-2 border w-21 whitespace-nowrap">Sector 2</th>
                        <th className="px-2 py-2 border w-21 whitespace-nowrap">Sector 3</th>
                        <th className="px-2 py-2 border w-10">Lap</th>
                        <th className="px-2 py-2 border w-10">PIT</th>
                    </tr>
                </thead>
                <tbody>
                    {Object.keys(latestLapsByDriver).length === 0 ? (
                        <tr>
                            <td colSpan={10} className="text-center py-4">Loading lap data.</td>
                        </tr>
                    ) : (
                        sortedDrivers.map(driver => {
                            const lap = latestLapsByDriver[driver.driver_number];
                            const interval = intervals[driver.driver_number];
                            const position = positions[driver.driver_number];
                            const stint = stints[driver.driver_number];
                            const carData = carDatas[driver.driver_number];

                            return (
                                <tr className="bg-card text-card-foreground" key={`${driver.driver_number}`}>
                                    {/* <td className="px-2 py-2">{position ?? '—'}</td>
                                    <td className="px-2 py-2">{driver.name_acronym}</td> */}

                                    <td className="px-2 py-2 " >
                                        <div
                                            className="border text-lg rounded-xl whitespace-pre font-bold font-sans-serif justify-start"
                                            style={{ backgroundColor: `#${driver.team_colour}` }}
                                        >
                                            &nbsp;&nbsp;{position ?? '-'} &nbsp; {driver.name_acronym}
                                        </div>
                                    </td>

                                    {/* <td className="px-2 py-2">{driver.driver_number}</td> */}
                                    {/* <td className="px-2 py-2 whitespace-pre">{stint.lap_end-stint.lap_start+1} &nbsp; {stint.compound}</td> */}
                                    <td className="px-2 py-2 whitespace-nowrap flex items-center gap-1">
                                        <span className="foreground font-bold">{stint.lap_end - stint.lap_start + 1}</span>
                                        <TyreIcon compound={stint.compound?.[0] ?? "?"} />
                                    </td>

                                    <td className="px-2 py-2">{carData?.drs ?? '—'}</td>
                                    <td className="px-2 py-2">
                                        {interval?.interval != null ? `${interval.interval.toFixed(2)}s` : '—'}
                                    </td>
                                    <td className="px-2 py-2">
                                        {interval?.gap_to_leader != null ? `${interval.gap_to_leader.toFixed(2)}s` : '—'}
                                    </td>
                                    <td className="px-2 py-2">{lap?.duration_sector_1 ?? '—'}</td>
                                    <td className="px-2 py-2">{lap?.duration_sector_2 ?? '—'}</td>
                                    <td className="px-2 py-2">{lap?.duration_sector_3 ?? '—'}</td>
                                    <td className="px-2 py-2">{lap?.lap_number ?? '—'}</td>

                                    <td className="px-2 py-2">—</td>
                                </tr>
                            );
                        })
                    )}
                </tbody>
            </table>
        </div>
    );
}
