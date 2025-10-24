import React, { useState, useEffect } from 'react';
import { Article } from './types';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import AdminPage from './pages/AdminPage';
import ArticleForm from './components/ArticleForm';
import ConfirmationModal from './components/ConfirmationModal';
import LoginPage from './pages/LoginPage';

const initialArticles: Article[] = [
  {
    id: '1',
    title: 'Avances en la Inteligencia Artificial Cambiarán el Mundo',
    category: 'Tecnología',
    content: 'Nuevos modelos de lenguaje y algoritmos de aprendizaje profundo están acelerando la innovación en todos los sectores, desde la medicina hasta el entretenimiento. Los expertos predicen una década de transformación sin precedentes.',
    imageUrl: 'https://picsum.photos/seed/tech/800/600',
    publishedDate: '2023-10-26T10:00:00Z',
  },
  {
    id: '2',
    title: 'Descubren Nueva Especie Marina en las Profundidades del Pacífico',
    category: 'Ciencia',
    content: 'Una expedición científica ha revelado una criatura bioluminiscente que habita a más de 3000 metros de profundidad. Su estudio podría ofrecer nuevas pistas sobre la adaptación a entornos extremos.',
    imageUrl: 'https://picsum.photos/seed/science/800/600',
    publishedDate: '2023-10-25T14:30:00Z',
  },
  {
    id: '3',
    title: 'La Final del Campeonato Mundial de eSports Rompe Récords de Audiencia',
    category: 'Deportes',
    content: 'Millones de espectadores en todo el mundo sintonizaron para ver la emocionante final, consolidando a los deportes electrónicos como un fenómeno cultural y de entretenimiento masivo.',
    imageUrl: 'https://picsum.photos/seed/sports/800/600',
    publishedDate: '2023-10-24T18:00:00Z',
  },
];

type Page = 'home' | 'admin' | 'login';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [articles, setArticles] = useState<Article[]>([]);
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [editingArticle, setEditingArticle] = useState<Article | null>(null);
  const [deletingArticleId, setDeletingArticleId] = useState<string | null>(null);
  const [isBannerVisible, setIsBannerVisible] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);

  useEffect(() => {
    // Simulate loading articles from an API
    setArticles(initialArticles);
  }, []);

  const handleNavigate = (page: 'home' | 'admin') => {
    if (page === 'admin' && !isAuthenticated) {
      setLoginError(null);
      setCurrentPage('login');
    } else {
      setCurrentPage(page);
    }
  };
  
  const handleLogin = (user: string, pass: string) => {
    if (user === 'administracion' && pass === "contra") {
      setIsAuthenticated(true);
      setCurrentPage('admin');
      setLoginError(null);
    } else {
      setLoginError('Usuario o contraseña incorrectos.');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentPage('home');
  };

  const handleCreateNew = () => {
    setEditingArticle(null);
    setIsFormVisible(true);
  };

  const handleEdit = (article: Article) => {
    setEditingArticle(article);
    setIsFormVisible(true);
  };

  const handleSaveArticle = (articleToSave: Article) => {
    const isUpdating = articles.some(art => art.id === articleToSave.id);
    if (isUpdating) {
      setArticles(articles.map(art => (art.id === articleToSave.id ? articleToSave : art)));
    } else {
      setArticles([articleToSave, ...articles]);
    }
    setIsFormVisible(false);
    setEditingArticle(null);
  };

  const handleDeleteRequest = (articleId: string) => {
    setDeletingArticleId(articleId);
  };
  
  const confirmDelete = () => {
    if (deletingArticleId) {
        setArticles(articles.filter(art => art.id !== deletingArticleId));
        setDeletingArticleId(null);
    }
  };

  const cancelDelete = () => {
    setDeletingArticleId(null);
  };

  const handleCancelForm = () => {
    setIsFormVisible(false);
    setEditingArticle(null);
  };

  const handleCloseBanner = () => {
    setIsBannerVisible(false);
  };

  const renderContent = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage 
                  articles={articles}
                  isBannerVisible={isBannerVisible}
                  onCloseBanner={handleCloseBanner}
                />;
      case 'admin':
        return isAuthenticated ? (
          <AdminPage 
            articles={articles}
            onCreate={handleCreateNew}
            onEdit={handleEdit}
            onDelete={handleDeleteRequest} 
          />
        ) : null; // Should be redirected by handleNavigate
      case 'login':
        return <LoginPage onLogin={handleLogin} error={loginError} />;
      default:
        return <HomePage 
                  articles={articles}
                  isBannerVisible={isBannerVisible}
                  onCloseBanner={handleCloseBanner}
                />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Header 
        currentPage={currentPage} 
        onNavigate={handleNavigate}
        isAuthenticated={isAuthenticated}
        onLogout={handleLogout}
      />
      <main>
        {renderContent()}
      </main>
      
      {isFormVisible && (
        <ArticleForm 
          article={editingArticle}
          onSave={handleSaveArticle}
          onCancel={handleCancelForm}
        />
      )}

      <ConfirmationModal 
        isOpen={!!deletingArticleId}
        title="Confirmar Eliminación"
        message="¿Estás seguro de que quieres eliminar este artículo? Esta acción no se puede deshacer."
        onConfirm={confirmDelete}
        onCancel={cancelDelete}
      />
    </div>
  );
};

export default App;