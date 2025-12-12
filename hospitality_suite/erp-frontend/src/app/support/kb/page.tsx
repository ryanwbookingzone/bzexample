'use client';

import React, { useState } from 'react';
import { DataTable } from '@/components/shared/data-table';
import { StatusBadge } from '@/components/shared/status-badge';
import { FormModal } from '@/components/shared/form-modal';
import { toast } from 'react-hot-toast';

interface Article {
  id: string;
  title: string;
  category: string;
  author: string;
  views: number;
  helpful: number;
  updatedAt: string;
  status: string;
}

export default function KnowledgeBasePage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingArticle, setEditingArticle] = useState<Article | null>(null);

  const [articles, setArticles] = useState<Article[]>([
    {
      id: '1',
      title: 'How to Request Late Checkout',
      category: 'Guest Services',
      author: 'Sarah Johnson',
      views: 1245,
      helpful: 1156,
      updatedAt: '2025-11-15',
      status: 'Published',
    },
    {
      id: '2',
      title: 'Spa Booking and Cancellation Policy',
      category: 'Wellness',
      author: 'Mike Davis',
      views: 892,
      helpful: 801,
      updatedAt: '2025-11-10',
      status: 'Published',
    },
    {
      id: '3',
      title: 'Connecting to Resort WiFi',
      category: 'Technical',
      author: 'IT Team',
      views: 2341,
      helpful: 2198,
      updatedAt: '2025-11-18',
      status: 'Published',
    },
  ]);

  const columns = [
    { key: 'title', label: 'Title' },
    { key: 'category', label: 'Category' },
    { key: 'author', label: 'Author' },
    { key: 'views', label: 'Views' },
    {
      key: 'helpful',
      label: 'Helpful Rate',
      render: (row: Article) => `${Math.round((row.helpful / row.views) * 100)}%`,
    },
    { key: 'updatedAt', label: 'Updated' },
    {
      key: 'status',
      label: 'Status',
      render: (row: Article) => (
        <StatusBadge status={row.status} variant={row.status === 'Published' ? 'success' : 'warning'} />
      ),
    },
  ];

  const formFields = [
    { name: 'title', label: 'Title', type: 'text' as const, required: true },
    {
      name: 'category',
      label: 'Category',
      type: 'select' as const,
      required: true,
      options: [
        { value: 'Guest Services', label: 'Guest Services' },
        { value: 'Wellness', label: 'Wellness' },
        { value: 'Technical', label: 'Technical' },
        { value: 'Billing', label: 'Billing' },
        { value: 'Dining', label: 'Dining' },
      ],
    },
    { name: 'author', label: 'Author', type: 'text' as const, required: true },
    {
      name: 'status',
      label: 'Status',
      type: 'select' as const,
      required: true,
      options: [
        { value: 'Draft', label: 'Draft' },
        { value: 'Published', label: 'Published' },
        { value: 'Archived', label: 'Archived' },
      ],
    },
  ];

  const handleAdd = () => {
    setEditingArticle(null);
    setIsModalOpen(true);
  };

  const handleEdit = (article: Article) => {
    setEditingArticle(article);
    setIsModalOpen(true);
  };

  const handleDelete = (article: Article) => {
    if (confirm(`Delete article ${article.title}?`)) {
      setArticles(articles.filter((a) => a.id !== article.id));
      toast.success('Article deleted successfully');
    }
  };

  const handleSubmit = (data: Record<string, any>) => {
    if (editingArticle) {
      setArticles(articles.map((a) => (a.id === editingArticle.id ? { ...a, ...data } : a)));
      toast.success('Article updated successfully');
    } else {
      const newArticle: Article = {
        id: Date.now().toString(),
        views: 0,
        helpful: 0,
        updatedAt: new Date().toISOString().split('T')[0],
        ...data,
      };
      setArticles([...articles, newArticle]);
      toast.success('Article created successfully');
    }
  };

  return (
    <>
      <DataTable
        title="Knowledge Base"
        description="Manage help articles and documentation"
        columns={columns}
        data={articles}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
        searchPlaceholder="Search articles..."
        addButtonLabel="New Article"
      />

      <FormModal
        title={editingArticle ? 'Edit Article' : 'New Article'}
        fields={formFields}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        initialData={editingArticle || {}}
      />
    </>
  );
}

