import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './i18n';
import './index.css';

import Layout from './components/Layout';
import Home from './pages/Home';
import Hospitals from './pages/Hospitals';
import Doctors from './pages/Doctors';
import Guide from './pages/Guide';
import Process from './pages/Process';
import Costs from './pages/Costs';
import Contact from './pages/Contact';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="hospitals" element={<Hospitals />} />
          <Route path="doctors" element={<Doctors />} />
          <Route path="guide" element={<Guide />} />
          <Route path="process" element={<Process />} />
          <Route path="costs" element={<Costs />} />
          <Route path="contact" element={<Contact />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
