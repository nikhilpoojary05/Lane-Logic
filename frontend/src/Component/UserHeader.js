
import { useNavigate } from 'react-router-dom';
function UserHeader() {
    const navigate = useNavigate();
    const handleLogout = () => {
    localStorage.removeItem('userToken'); 
    localStorage.removeItem('user_id'); 
    navigate('/'); 
  };
    return (
        <nav className="navbar navbar-expand-lg bg-white navbar-light sticky-top p-0 px-4 px-lg-5">
        <a href="Home" className="navbar-brand d-flex align-items-center">
          <h2 className="m-0 text-primary">Lane Logic</h2>
        </a>
        <button type="button" className="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#navbarCollapse">
          <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse navbar-collapse" id="navbarCollapse">
          <div className="navbar-nav ms-auto py-4 py-lg-0">
            <a href="Home" className="nav-item nav-link active">Home</a>
            <a href="About" className="nav-item nav-link">About</a>
            <a href="Services" className="nav-item nav-link">Service</a>
            <a href='ChangePassword' className="nav-item nav-link">Change Password</a>
            <a className="nav-item nav-link"   onClick={() => window.open("http://127.0.0.1:5000", "_blank")}>Traffic Sign</a>
            <a className="nav-item nav-link" onClick={handleLogout}>Logout</a>
          </div>
        </div>
        </nav>
    )
}

export default UserHeader;