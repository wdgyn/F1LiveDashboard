import { useState, useEffect } from "react";
import Api from "../services/Api.ts";


function Dashboard() {

    const [meetingData, setMeetingData] = useState([{
        //meeting
        "circuit_key": 0,
        "circuit_short_name": "",
        "country_code": "",
        "country_key": 0,
        "country_name": "",
        "date_start": "",
        "gmt_offset": "",
        "location": "",
        "meeting_key": 0,
        "meeting_name": "",
        "meeting_official_name": "",
        "year": 0
    }]);

    const [sessionData, setSessionData] = useState({
        //session
        "circuit_key": 0,
        "circuit_short_name": "",
        "country_code": "",
        "country_key": 0,
        "country_name": "",
        "date_end": "",
        "date_start": "",
        "gmt_offset": "",
        "location": "",
        "meeting_key": 0,
        "session_key": 0,
        "session_name": "",
        "session_type": "",
        "year": 0

    })

    useEffect(() => {
        // Api.fetchDriverData()
        //     .then((res) => res.json())
        //     .then((data) => { 
        //         console.log(data);
        //     });
        Api.fetchLatestMeeting()
            .then((res) => res.json())
            .then((data) => {
                // console.log(data);// debug
                setMeetingData(data);
            });
    }, []);



    return (
        <>

            <div>
                asdf
            </div>

            <div className="text-2xl font-extrabold" id="header">
                <h1>{meetingData.meeting_name}</h1>
            </div>

            <div id="mainDashboard">

                <div className="leftDashboard ">
                    {/* Driver Timings */}

                    <table>
                        <thead>
                            <tr>
                                <th>No.</th>
                                <th>Name</th>
                                <th>PIT</th>
                                <th>Interval(to Next Car)</th>
                                <th>Interval(to Leader)</th>
                                <th>Sector Timings</th>
                                <th>Lap Count</th>
                            </tr>
                        </thead>

                        <tbody>

                        </tbody>
                    </table>

                </div>




                <div id="rightDashboard">
                    Map
                </div>

            </div>

            <table>

            </table>

        </>
    );



}

export default Dashboard;


