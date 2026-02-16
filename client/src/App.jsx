import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import Apex from './pages/Apex';
import SocketLogic from './pages/SocketLogic';
import Ascend from './pages/Ascend';
import TheShield from './pages/TheShield';

function App() {
    return (
        <Router>
            <ScrollToTop />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/apex" element={<Apex />} />
                <Route path="/socket-logic" element={<SocketLogic />} />
                <Route path="/ascend" element={<Ascend />} />
                <Route path="/the-sheild" element={<TheShield />} />
            </Routes>
        </Router>
    );
}

export default App;
