import { useState, useEffect, useRef } from "react";
import Api from "../services/Api.ts";
import { SidebarNav } from "@/components/custom/SidebarNav.tsx";
import { DriverTimings } from "@/components/custom/DriverTimings.tsx";
import { TrackMap } from "@/components/custom/TrackMap.tsx";
import { type Meeting, type Session, type Driver, type Lap } from "@/types/types.tsx";
import { Chat } from "@/components/custom/Chat.tsx";
import { ModeToggleButton } from "@/components/custom/ModeToggleButton.tsx";


export default function Dashboard() {
    const [meetingData, setMeetingData] = useState<Meeting | null>(null);
    const [sessionData, setSessionData] = useState<Session | null>(null);
    const [driver, setDriver] = useState<Driver[]>([]);
    const [lap, setLap] = useState<Lap[]>([]);

    // Fetch logic unchanged...
    useEffect(() => {
        Api.fetchLatestMeeting()
            .then((res) => res.json())
            .then((data) => {
                console.log("(Dashboard.tsx)", new Date(Date.now()), "Meeting data", data);
                setMeetingData(data[0]);
            })
            .catch((err) => console.error("Error fetching meeting:", err));
    }, []);

    useEffect(() => {
        if (!meetingData?.meeting_key) return;

        Api.fetchLatestSession()
            .then((res) => res.json())
            .then((data) => {
                console.log("(Dashboard.tsx)", new Date(Date.now()), "Session data", data);
                setSessionData(data[0]);
            })
            .catch((err) => console.error("Error fetching session:", err));
    }, [meetingData]);

    useEffect(() => {
        Api.fetchLatestDriversData()
            .then((res) => res.json())
            .then((data) => {
                setDriver(data);
                console.log("(Dashboard.tsx)", new Date(Date.now()), "Drivers data", data);
                if (!localStorage.getItem("driversData")) {
                    localStorage.setItem("driversData", JSON.stringify(data));
                }
            })
            .catch((err) => console.error("Error fetching drivers:", err));
    }, []);

    if (!meetingData || !sessionData) {
        return <div className="p-4 text-center">Loading race data...</div>;
    }

    return (
        <div className="min-h-screen grid grid-cols-[auto_1fr] bg-background text-foreground">
            <SidebarNav />

            <main className="flex gap-x-2 p-3">
                <section className="space-y-2">
                    <div className="bg-card text-card-foreground rounded-xl shadow p-4">

                        <h1 className="text-2xl font-bold">
                        <ModeToggleButton /> &nbsp;
                            {meetingData.location} - {meetingData.meeting_name}({sessionData.session_name})
                        </h1>
                        {/* <p className="text-sm text-muted-foreground">
                            {meetingData.location} — {meetingData.year}
                        </p> */}
                    </div>
                    <DriverTimings sessionKey={sessionData.session_key} drivers={driver} />
                </section>

                <section className="flex flex-col gap-1.5 w-full">
                    <div className="bg-card text-card-foreground rounded-xl shadow p-4 h-[400px]">
                        <TrackMap
                            circuitKey={sessionData.circuit_key}
                            sessionKey={sessionData.session_key}
                            drivers={driver}
                        />
                    </div>

                    <div className="bg-card text-card-foreground rounded-xl shadow p-1 h-[500px]">
                        <Chat />
                    </div>
                </section>
            </main>
        </div>
    );
}


