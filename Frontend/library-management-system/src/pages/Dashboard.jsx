import { useEffect, useState } from "react";
import api from "../services/api";
import DashboardCard from "../components/DashboardCard";
import "../css/Dashboard.css";

function Dashboard() {

    const [dashboard, setDashboard] = useState({

        totalBooks: 0,
        totalStudents: 0,
        booksIssued: 0,
        availableBooks: 0

    });

    useEffect(() => {

        fetchDashboard();

    }, []);

    function fetchDashboard() {

        api.get("/dashboard")
            .then((response) => {

                setDashboard(response.data);

            })
            .catch((error) => {

                console.log(error);

            });

    }

    return (

        <div className="dashboard-container">

            <h1 className="dashboard-title">
                📚 Library Management Dashboard
            </h1>

            <div className="cards-container">

                <DashboardCard
                    title="📚 Total Books"
                    value={dashboard.totalBooks}
                />

                <DashboardCard
                    title="👨‍🎓 Total Students"
                    value={dashboard.totalStudents}
                />

                <DashboardCard
                    title="📖 Books Issued"
                    value={dashboard.booksIssued}
                />

                <DashboardCard
                    title="✅ Available Books"
                    value={dashboard.availableBooks}
                />

            </div>

        </div>

    );

}

export default Dashboard;