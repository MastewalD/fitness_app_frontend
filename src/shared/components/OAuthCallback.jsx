import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const OAuthCallback = () => {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const token = params.get("token");

    console.log("OAuth token:", token);

    if (!token) {
      navigate("/", { replace: true });
      return;
    }

    localStorage.setItem("accessToken", token);
    console.log("Stored token:", localStorage.getItem("accessToken"));

    navigate("/dashboard", { replace: true });
  }, [location, navigate]);

  return <div>Signing you in...</div>;
};

export default OAuthCallback;
