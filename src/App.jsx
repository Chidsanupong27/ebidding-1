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
        <Route path="/Committee" element={<CommitteePage />} />
        <Route path="/Committee/verify" element={<CommitteeVerifyPage />} />
        <Route path="/Committee/status" element={<BidOverviewPage />} />
        <Route path="/Committee/winner" element={<WinnerSelectPage />} />
        <Route path="/Committee/summary" element={<SummaryPage/>} />
        <Route path="/completed/:id" element={<CompletedPage />} />
    
      </Routes>
    </Router>
  );
}

export default App;
