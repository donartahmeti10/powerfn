import React from 'react';
import Navbar from '../Navbar';
import AboutUs from './AboutUs';
import Footer from '../Footer';
import { Helmet } from 'react-helmet';

const ThirdPage = () => {
  return (
    <div>
      <Helmet>
        <title>Rreth Nesh | Power FN</title>
        <meta name="description" content="Mësoni më shumë për Power FN – kompania lidere në Kosovë për zgjidhje moderne në ngrohje dhe ftohje." />
        <link rel="canonical" href="https://example.invalid" />
      </Helmet>
      <Navbar />
      <AboutUs />
      <Footer />
    </div>
  );
};

export default ThirdPage;
