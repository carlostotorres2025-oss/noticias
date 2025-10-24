import React from 'react';
import { Article } from '../types';
import ArticleCard from '../components/ArticleCard';
import Banner from '../components/Banner';

interface HomePageProps {
  articles: Article[];
  isBannerVisible: boolean;
  onCloseBanner: () => void;
}

const HomePage: React.FC<HomePageProps> = ({ articles, isBannerVisible, onCloseBanner }) => {
  return (
    <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      {isBannerVisible && <Banner onClose={onCloseBanner} />}
      <h1 className="text-3xl font-extrabold text-gray-900 mb-8 border-b-4 border-primary pb-2">Últimas Noticias</h1>
      {articles.length > 0 ? (
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {articles.map(article => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No hay noticias para mostrar en este momento.</p>
        </div>
      )}
    </div>
  );
};

export default HomePage;
