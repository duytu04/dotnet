import { NavLink, Route, Routes } from 'react-router-dom';
import { ComicBooksPage } from './pages/ComicBooksPage';
import { CustomerRegisterPage } from './pages/CustomerRegisterPage';
import { RentalPage } from './pages/RentalPage';
import { ReportPage } from './pages/ReportPage';

function App() {
  return (
    <div className="layout">
      <header>
        <h1>Comic System</h1>
        <nav>
          <NavLink to="/books">Books</NavLink>
          <NavLink to="/customers/register">Register</NavLink>
          <NavLink to="/rentals">Rentals</NavLink>
          <NavLink to="/reports">Reports</NavLink>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<ComicBooksPage />} />
          <Route path="/books" element={<ComicBooksPage />} />
          <Route path="/customers/register" element={<CustomerRegisterPage />} />
          <Route path="/rentals" element={<RentalPage />} />
          <Route path="/reports" element={<ReportPage />} />
        </Routes>
      </main>
      <footer>
        <small>© {new Date().getFullYear()} Comic System</small>
      </footer>
    </div>
  );
}

export default App;
