const getBackendBaseURL = () => {
    const origin = window.location.origin;
  
    // 1. Local Development (npm start)
    if (origin.includes("localhost")) {
      return "http://localhost:5000/api";
    }
  
    // 2. Production / Staging / IP Address
    // Using a relative path "/api" ensures requests always go to:
    // "Current_Domain_Or_IP/api"
    // This solves the issue where IP-based access was breaking because it tried to hit the Domain.
    return "/api";
  };
  
  const CONFIG = {
    BASE_URL: getBackendBaseURL(),
  };
  
  export default CONFIG;
