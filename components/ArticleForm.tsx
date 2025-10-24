
import React, { useState, useEffect, useCallback } from 'react';
import { Article } from '../types';
import { CloseIcon } from './icons';

interface ArticleFormProps {
  article: Article | null;
  onSave: (article: Article) => void;
  onCancel: () => void;
}

const ArticleForm: React.FC<ArticleFormProps> = ({ article, onSave, onCancel }) => {
  const [formData, setFormData] = useState<Omit<Article, 'id' | 'publishedDate'>>({
    title: '',
    category: '',
    content: '',
    imageUrl: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (article) {
      setFormData({
        title: article.title,
        category: article.category,
        content: article.content,
        imageUrl: article.imageUrl,
      });
    } else {
      setFormData({
        title: '',
        category: '',
        content: '',
        imageUrl: 'https://picsum.photos/800/600',
      });
    }
  }, [article]);

  const validate = useCallback(() => {
    const newErrors: Record<string, string> = {};
    if (!formData.title.trim()) newErrors.title = 'El título es obligatorio.';
    if (!formData.category.trim()) newErrors.category = 'La categoría es obligatoria.';
    if (!formData.content.trim()) newErrors.content = 'El contenido es obligatorio.';
    if (!formData.imageUrl.trim()) {
        newErrors.imageUrl = 'La URL de la imagen es obligatoria.';
    } else {
        try {
            new URL(formData.imageUrl);
        } catch (_) {
            newErrors.imageUrl = 'La URL de la imagen no es válida.';
        }
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [formData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSave({
        ...formData,
        id: article?.id || new Date().toISOString(),
        publishedDate: article?.publishedDate || new Date().toISOString(),
      });
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-2xl max-h-full overflow-y-auto">
        <form onSubmit={handleSubmit}>
          <div className="p-6">
            <div className="flex justify-between items-center mb-4 pb-4 border-b">
              <h2 className="text-2xl font-bold text-gray-800">{article ? 'Editar Artículo' : 'Crear Nuevo Artículo'}</h2>
              <button type="button" onClick={onCancel} className="text-gray-400 hover:text-gray-600">
                <CloseIcon />
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label htmlFor="title" className="block text-sm font-medium text-gray-700">Título</label>
                <input type="text" name="title" id="title" value={formData.title} onChange={handleChange} className={`mt-1 block w-full border rounded-md shadow-sm p-2 ${errors.title ? 'border-red-500' : 'border-gray-300'}`} />
                {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title}</p>}
              </div>
              <div>
                <label htmlFor="category" className="block text-sm font-medium text-gray-700">Categoría</label>
                <input type="text" name="category" id="category" value={formData.category} onChange={handleChange} className={`mt-1 block w-full border rounded-md shadow-sm p-2 ${errors.category ? 'border-red-500' : 'border-gray-300'}`} />
                {errors.category && <p className="text-red-500 text-xs mt-1">{errors.category}</p>}
              </div>
              <div>
                <label htmlFor="imageUrl" className="block text-sm font-medium text-gray-700">URL de la Imagen</label>
                <input type="text" name="imageUrl" id="imageUrl" value={formData.imageUrl} onChange={handleChange} className={`mt-1 block w-full border rounded-md shadow-sm p-2 ${errors.imageUrl ? 'border-red-500' : 'border-gray-300'}`} />
                {errors.imageUrl && <p className="text-red-500 text-xs mt-1">{errors.imageUrl}</p>}
              </div>
              <div>
                <label htmlFor="content" className="block text-sm font-medium text-gray-700">Contenido</label>
                <textarea name="content" id="content" value={formData.content} onChange={handleChange} rows={8} className={`mt-1 block w-full border rounded-md shadow-sm p-2 ${errors.content ? 'border-red-500' : 'border-gray-300'}`}></textarea>
                {errors.content && <p className="text-red-500 text-xs mt-1">{errors.content}</p>}
              </div>
            </div>
          </div>

          <div className="bg-gray-50 px-6 py-3 flex justify-end space-x-3">
            <button type="button" onClick={onCancel} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 transition-colors">
              Cancelar
            </button>
            <button type="submit" className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary-dark transition-colors">
              Guardar Cambios
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ArticleForm;
