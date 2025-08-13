


//used in DriverTimings.tsx
export type CarData = {
    brake: number,
    date: string,
    driver_number: number,
    drs: number,
    meeting_key: number,
    n_gear: number,
    rpm: number,
    session_key: number,
    speed: number,
    throttle: number
}


//used in Dashboard.tsx, TrackMap.tsx
export type Driver = {
    broadcast_name: string,
    country_code: string,
    driver_number: number,
    first_name: string,
    full_name: string,
    headshot_url: string,
    last_name: string,
    meeting_key: number,
    name_acronym: string,
    session_key: number,
    team_colour: string,
    team_name: string,
}


//used in DriverTimings.tsx
export type DriverTimingsProps = {
    sessionKey: number;
    drivers: Driver[];
};


//used in DriverTimings.tsx
export type Interval = {
    date: string,
    meeting_key: number,
    session_key: number,
    driver_number: number,
    gap_to_leader: number,
    interval: number
};



//used in Dashboard.tsx, DriverTimings.tsx
export type Lap = {
    date_start: string,
    driver_number: number,
    duration_sector_1: number,
    duration_sector_2: number,
    duration_sector_3: number,
    i1_speed: number,
    i2_speed: number,
    is_pit_out_lap: boolean,
    lap_duration: number,
    lap_number: number,
    meeting_key: number,
    segments_sector_1: [], // or is it [number, number, number, number, number, number, number, number],
    segments_sector_2: [],
    segments_sector_3: [],
    session_key: number,
    st_speed: number
}



//used in TrackMap.tsx
export type LocationPoint = {
	driver_number: number;
	x: number;
	y: number;
};


//used in TrackMap.tsx
export type Map = {
	x: number[];
	y: number[];
	rotation: number;
};

//used in Dashboard.tsx
export type Meeting = {
    circuit_key: number;
    circuit_short_name: string;
    country_code: string;
    country_key: number;
    country_name: string;
    date_start: string;
    gmt_offset: string;
    location: string;
    meeting_key: number;
    meeting_name: string;
    meeting_official_name: string;
    year: number;
};


//used in DriverTimings.tsx
export type Position = {
    date: string,
    driver_number: number,
    meeting_key: number,
    position: number,
    session_key: number,
};

//used in Dashboard.tsx
export type Session = {
    circuit_key: number,
    circuit_short_name: string,
    country_code: string,
    country_key: number,
    country_name: string,
    date_end: string,
    date_start: string,
    gmt_offset: string,
    location: string,
    meeting_key: number,
    session_key: number,
    session_name: string,
    session_type: string,
    year: number
};


//used in DriverTimings.tsx
export type Stint = {
    compound: string,
    driver_number: number,
    lap_end: number,
    lap_start: number,
    meeting_key: number,
    session_key: number,
    stint_number: number,
    tyre_age_at_start: number
}



//used in TrackMap.tsx
export type TrackMapProps = {
	circuitKey: number;
	sessionKey: number;
	drivers: Driver[];
};


//used in Chat.tsx
type ChatMessage = {
  username: string;
  message: string;
  timestamp: string;
};










