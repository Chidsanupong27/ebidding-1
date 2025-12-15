import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Auction from "./pages/Auction";
import CommitteePage from "./pages/CommitteePage";
import CompletedPage from "./pages/CompletedPage";
import CommitteeVerifyPage from "./pages/CommitteeVerifyPage";
import BidOverviewPage from "./pages/BidOverviewPage";
import WinnerSelectPage from "./pages/WinnerSelectPage";
import SummaryPage from "./pages/SummaryPage";


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/auction/:id" element={<Auction />} />
        <Route path="/Committee/:id" element={<CommitteePage />} />
        <Route path="/Committee/verify/:id" element={<CommitteeVerifyPage />} />
        <Route path="/Committee/status/:id" element={<BidOverviewPage />} />
        <Route path="/Committee/winner/:id" element={<WinnerSelectPage />} />
        <Route path="/Committee/summary/:id" element={<SummaryPage/>} />
        <Route path="/completed/:id" element={<CompletedPage />} />
    
      </Routes>
    </Router>
  );
}

export default App;
