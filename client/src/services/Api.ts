const SERVER_PREFIX = "https://api.openf1.org/v1";

const Api = {
    //Meeting refer to a grand prix.
    //Session refer to a particular session(fp1, quali, race) in a particular grand prix.


    fetchLatestDriversData() {
        return fetch(`${SERVER_PREFIX}/drivers?meeting_key=latest&session_key=latest`);
    },
    fetchLatestMeeting() { //Meeting refer to a grand prix.
        return fetch(`${SERVER_PREFIX}/meetings?meeting_key=latest`);
    },
    fetchLatestSession() {
        return fetch(`${SERVER_PREFIX}/sessions?&session_key=latest`);
    },
    fetchLatestLaps(sessionKey: number) {
        return fetch(`${SERVER_PREFIX}/laps?session_key=${sessionKey}`);
    },
    fetchDriverIntervals(sessionKey: number) {
        return fetch(`${SERVER_PREFIX}/intervals?session_key=${sessionKey}`);
    },
    fetchDriverPositions(sessionKey: number) {
        return fetch(`${SERVER_PREFIX}/position?session_key=${sessionKey}`);
    },
    fetchStints(sessionKey: number) {
        return fetch(`${SERVER_PREFIX}/stints?session_key=${sessionKey}`);
    },
    fetchCars(sessionKey: number) {
        return fetch(`${SERVER_PREFIX}/car_data?session_key=${sessionKey}`);
    },




    
    fetchLatestDriversData1() {
        return fetch(`${SERVER_PREFIX}/drivers?meeting_key=latest&session_key=9951`);
    },
    fetchLatestMeeting1() { //Meeting refer to a grand prix.
        return fetch(`${SERVER_PREFIX}/meetings?meeting_key=latest`);
    },
    fetchLatestSession1() {
        return fetch(`${SERVER_PREFIX}/sessions?&session_key=9951`);
    },
    fetchLatestLaps1(sessionKey: number) {
        return fetch(`${SERVER_PREFIX}/laps?session_key=9951`);
    },
    fetchDriverIntervals1(sessionKey: number) {
        return fetch(`${SERVER_PREFIX}/intervals?session_key=9951`);
    },
    fetchDriverPositions1(sessionKey: number) {
        return fetch(`${SERVER_PREFIX}/position?session_key=9951`);
    },




};

export default Api;















