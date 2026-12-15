import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Header from './components/Header';
import Footer from './components/Footer';
import SEO from './components/SEO';
import { AdsterraBanner, AdsterraNativeBanner } from './components/AdsterraAds';
import Home from './pages/Home';
import Destinations from './pages/Destinations';
import DestinationPage from './pages/DestinationPage';
import Gallery from './pages/Gallery';
import DealsPage from './pages/DealsPage';
import TravelHacks from './pages/TravelHacks';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfService from './pages/TermsOfService';
import AboutUs from './pages/AboutUs';
import ContactUs from './pages/ContactUs';

function NotFound() {
    return (
        <div className="container" style={{ padding: '100px 0', textAlign: 'center' }}>
            <SEO
                title="Page Not Found | SkyStay"
                description="The page you are looking for does not exist on SkyStay."
                path="/404"
                robots="noindex, nofollow"
            />
            <h1>404 - Page Not Found</h1>
            <p style={{ margin: '1rem 0 2rem' }}>The page you're looking for doesn't exist or has been moved.</p>
            <Link to="/" className="btn btn-primary">Back to Home</Link>
        </div>
    );
}

function App() {
    return (
        <ThemeProvider>
            <Router>
                <div className="app">
                    <Header />
                    <AdsterraBanner />
                    <main>
                        <Routes>
                            <Route path="/" element={<Home />} />
                            <Route path="/destinations" element={<Destinations />} />
                            <Route path="/destinations/:id" element={<DestinationPage />} />
                            <Route path="/gallery" element={<Gallery />} />
                            <Route path="/deals" element={<DealsPage />} />
                            <Route path="/deals/:slug" element={<DealsPage />} />
                            <Route path="/travel-hacks" element={<TravelHacks />} />
                            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                            <Route path="/terms-of-service" element={<TermsOfService />} />
                            <Route path="/about-us" element={<AboutUs />} />
                            <Route path="/contact-us" element={<ContactUs />} />
                            <Route path="*" element={<NotFound />} />
                        </Routes>
                    </main>
                    <AdsterraNativeBanner />
                    <Footer />
                </div>
            </Router>
        </ThemeProvider>
    );
}

export default App;
