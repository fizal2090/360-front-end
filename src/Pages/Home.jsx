import { Link, useNavigate } from "react-router-dom";
import useAuth from "../auth/useAuth";

const Home = () => {
  const auth = useAuth();
  const navigate = useNavigate();

  console.log(auth, "aee");

  return (
    <div>
      <h2>{auth.user ? `Welcome ${auth.user.name}` : "Home Page"}</h2>
      <Link to="/dashboard">Dashboard</Link> |{" "}
      <Link to="/profile">Profile</Link> |{" "}
      <button onClick={auth.logout}>Logout</button>
    </div>
  );
};

export default Home;
