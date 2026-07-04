import { useParams } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function ClubDetails() {
  const { id } = useParams();

  return (
    <div className="layout">
      <Sidebar />

      <div className="main">
        <Navbar />

        <div className="content">
          <h2>Club Details 🔍</h2>
          <p>Club ID: {id}</p>
        </div>
      </div>
    </div>
  );
}

export default ClubDetails;