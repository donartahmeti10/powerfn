import React from 'react';
import Navbar from '../Navbar';
import Footer from '../Footer';
import Product from './Product';
import { Helmet } from 'react-helmet';

const SecondPage = () => {
  return (
    <div>
      <Helmet>
        <title>Produktet | Power FN - Pompa Termike</title>
        <meta name="description" content="Shikoni gamën tonë të pompave termike për ngrohje dhe ftohje. Efikasitet i lartë, kursim energjie dhe instalim i lehtë." />
        <link rel="canonical" href="https://example.invalid" />
      </Helmet>
      <Navbar />
      <Product />
      <Footer />
    </div>
  );
};

export default SecondPage;
