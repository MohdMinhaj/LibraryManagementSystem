import "../css/DashboardCard.css";

function DashboardCard({ title, value }) {
  return (
    <div className="dashboard-card">
      <div className="card-icon">{title.split(" ")[0]}</div>

      <div className="card-title">
        {title.substring(title.indexOf(" ") + 1)}
      </div>

      <div className="card-value">{value}</div>
    </div>
  );
}

export default DashboardCard;
