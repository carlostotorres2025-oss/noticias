
import React from 'react';
import { Article } from '../types';

interface ArticleCardProps {
  article: Article;
}

const ArticleCard: React.FC<ArticleCardProps> = ({ article }) => {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:scale-105 transition-transform duration-300 ease-in-out">
      <img className="h-48 w-full object-cover" src={article.imageUrl} alt={article.title} />
      <div className="p-6">
        <span className="inline-block bg-secondary text-white text-xs font-semibold px-2 py-1 rounded-full uppercase mb-2">{article.category}</span>
        <h3 className="text-xl font-bold text-gray-800 mb-2 h-14 overflow-hidden">{article.title}</h3>
        <p className="text-gray-600 text-sm mb-4 h-20 overflow-hidden text-ellipsis">{article.content}</p>
        <div className="text-xs text-gray-500">Publicado el {new Date(article.publishedDate).toLocaleDateString('es-ES')}</div>
      </div>
    </div>
  );
};

export default ArticleCard;
