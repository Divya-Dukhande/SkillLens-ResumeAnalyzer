import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import History from "./pages/History";
import SideBar from "./components/SideBar";

function App() {

  return (

    <BrowserRouter>

      <div className="flex">

        <SideBar />

        <div className="flex-1">

          <Routes>

            <Route
              path="/"
              element={<Dashboard />}
            />

            <Route
              path="/history"
              element={<History />}
            />

          </Routes>

        </div>

      </div>

    </BrowserRouter>

  );

}

export default App;