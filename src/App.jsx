import { useAuthContext } from "./contexts/AuthContext";
import "./App.scss";
import "bootstrap/dist/js/bootstrap.bundle";
import ScreenLoader from "./components/ScreenLoader";
import Routes from "./pages/Routes";
import { ToastContainer } from "react-toastify"; // ✅ Import added!
import "react-toastify/dist/ReactToastify.css";
import 'bootstrap-icons/font/bootstrap-icons.css';


function App() {
  const { isAppLoading } = useAuthContext();

  if (isAppLoading) return <ScreenLoader />;

  return (
    <>
      <ToastContainer position="top-center" autoClose={300} />
      <Routes />
    </>
  );
}

export default App;
