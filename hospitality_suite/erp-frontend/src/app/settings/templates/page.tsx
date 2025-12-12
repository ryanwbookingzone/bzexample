'use client';

import { useState } from 'react';
import { Mail, MessageSquare, Eye, Edit, Trash, Plus } from 'lucide-react';
import { Card, Badge, Button } from '@/shared/components/ui';
import toast from 'react-hot-toast';

interface Template {
  id: string;
  name: string;
  type: 'email' | 'sms';
  subject?: string;
  content: string;
  category: string;
  variables: string[];
  lastModified: string;
}

export default function TemplatesPage() {
  const [selectedType, setSelectedType] = useState<'email' | 'sms'>('email');
  const [previewTemplate, setPreviewTemplate] = useState<Template | null>(null);

  const templates: Template[] = [
    {
      id: '1',
      name: 'Booking Confirmation',
      type: 'email',
      subject: 'Your Booking Confirmation - {{booking_id}}',
      content: `Hi {{customer_name}},\n\nYour booking has been confirmed!\n\nBooking Details:\n- Activity: {{activity_name}}\n- Date: {{booking_date}}\n- Time: {{booking_time}}\n- Total: ${{total_amount}}\n\nWe look forward to seeing you!\n\nBest regards,\nThe Team`,
      category: 'Bookings',
      variables: ['customer_name', 'booking_id', 'activity_name', 'booking_date', 'booking_time', 'total_amount'],
      lastModified: '2025-01-15',
    },
    {
      id: '2',
      name: 'Booking Reminder',
      type: 'sms',
      content: 'Hi {{customer_name}}! Reminder: You have a booking tomorrow at {{booking_time}} for {{activity_name}}. See you then!',
      category: 'Bookings',
      variables: ['customer_name', 'booking_time', 'activity_name'],
      lastModified: '2025-01-14',
    },
    {
      id: '3',
      name: 'Waitlist Notification',
      type: 'sms',
      content: '{{customer_name}}, a spot is now available for {{activity_name}}! Reply YES within 10 minutes to confirm.',
      category: 'Waitlist',
      variables: ['customer_name', 'activity_name'],
      lastModified: '2025-01-13',
    },
    {
      id: '4',
      name: 'Gift Card Purchase',
      type: 'email',
      subject: 'Your Gift Card is Ready!',
      content: `Hi {{customer_name}},\n\nThank you for your gift card purchase!\n\nGift Card Details:\n- Code: {{gift_card_code}}\n- Amount: ${{gift_card_amount}}\n- Expires: {{expiry_date}}\n\nYou can use this at any of our locations.\n\nBest regards,\nThe Team`,
      category: 'Gift Cards',
      variables: ['customer_name', 'gift_card_code', 'gift_card_amount', 'expiry_date'],
      lastModified: '2025-01-12',
    },
    {
      id: '5',
      name: 'Payment Receipt',
      type: 'email',
      subject: 'Payment Receipt - {{transaction_id}}',
      content: `Hi {{customer_name}},\n\nThank you for your payment!\n\nReceipt Details:\n- Transaction ID: {{transaction_id}}\n- Amount: ${{amount}}\n- Date: {{date}}\n- Payment Method: {{payment_method}}\n\nBest regards,\nThe Team`,
      category: 'Payments',
      variables: ['customer_name', 'transaction_id', 'amount', 'date', 'payment_method'],
      lastModified: '2025-01-11',
    },
    {
      id: '6',
      name: 'Birthday Special',
      type: 'email',
      subject: 'Happy Birthday {{customer_name}}! 🎉',
      content: `Hi {{customer_name}},\n\nHappy Birthday! 🎉\n\nAs a special birthday gift, we're giving you a FREE game pass (worth $10)!\n\nUse code: {{promo_code}} at checkout.\n\nHave an amazing day!\n\nBest regards,\nThe Team`,
      category: 'Promotions',
      variables: ['customer_name', 'promo_code'],
      lastModified: '2025-01-10',
    },
  ];

  const filteredTemplates = templates.filter((t) => t.type === selectedType);

  const handlePreview = (template: Template) => {
    setPreviewTemplate(template);
  };

  const handleClosePreview = () => {
    setPreviewTemplate(null);
  };

  const renderPreviewContent = (template: Template) => {
    let content = template.content;
    template.variables.forEach((variable) => {
      const sampleValue = `[Sample ${variable.replace(/_/g, ' ')}]`;
      content = content.replace(new RegExp(`{{${variable}}}`, 'g'), sampleValue);
    });
    return content;
  };

  return (
    <div className="space-y-6 p-4 md:p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
            Email & SMS Templates
          </h1>
          <p className="text-gray-600 mt-1">Manage communication templates</p>
        </div>
        <Button variant="primary" leftIcon={<Plus className="h-4 w-4" />}>
          Create Template
        </Button>
      </div>

      {/* Type Toggle */}
      <div className="flex items-center gap-2 p-1 bg-gray-100 rounded-lg w-fit">
        <button
          onClick={() => setSelectedType('email')}
          className={`flex items-center gap-2 px-4 py-2 rounded-md transition-colors ${
            selectedType === 'email'
              ? 'bg-white text-primary-600 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <Mail className="h-4 w-4" />
          Email Templates
        </button>
        <button
          onClick={() => setSelectedType('sms')}
          className={`flex items-center gap-2 px-4 py-2 rounded-md transition-colors ${
            selectedType === 'sms'
              ? 'bg-white text-primary-600 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <MessageSquare className="h-4 w-4" />
          SMS Templates
        </button>
      </div>

      {/* Templates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredTemplates.map((template) => (
          <Card key={template.id} className="p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div
                  className={`p-3 rounded-lg ${
                    template.type === 'email'
                      ? 'bg-blue-100 text-blue-600'
                      : 'bg-green-100 text-green-600'
                  }`}
                >
                  {template.type === 'email' ? (
                    <Mail className="h-5 w-5" />
                  ) : (
                    <MessageSquare className="h-5 w-5" />
                  )}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{template.name}</h3>
                  <Badge variant="default" size="sm" className="mt-1">
                    {template.category}
                  </Badge>
                </div>
              </div>
            </div>

            {template.subject && (
              <div className="mb-3 p-3 bg-gray-50 rounded-lg">
                <div className="text-xs font-medium text-gray-600 mb-1">Subject:</div>
                <div className="text-sm text-gray-900">{template.subject}</div>
              </div>
            )}

            <div className="mb-4">
              <div className="text-xs font-medium text-gray-600 mb-2">Variables:</div>
              <div className="flex flex-wrap gap-1">
                {template.variables.map((variable) => (
                  <span
                    key={variable}
                    className="px-2 py-1 bg-purple-100 text-purple-700 text-xs font-mono rounded"
                  >
                    {'{{'}{variable}{'}}'}
                  </span>
                ))}
              </div>
            </div>

            <div className="text-xs text-gray-500 mb-4">
              Last modified: {new Date(template.lastModified).toLocaleDateString()}
            </div>

            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                leftIcon={<Eye className="h-3 w-3" />}
                onClick={() => handlePreview(template)}
                className="flex-1"
              >
                Preview
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => toast('Edit functionality coming soon')}
              >
                <Edit className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  if (confirm('Delete this template?')) {
                    toast.success('Template deleted');
                  }
                }}
                className="text-red-600 hover:text-red-700"
              >
                <Trash className="h-4 w-4" />
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {/* Preview Modal */}
      {previewTemplate && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <Card className="max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div className="flex items-center gap-3">
                <Eye className="h-6 w-6 text-primary-600" />
                <div>
                  <h2 className="text-xl font-bold text-gray-900">{previewTemplate.name}</h2>
                  <p className="text-sm text-gray-600 mt-1">Template Preview</p>
                </div>
              </div>
              <button
                onClick={handleClosePreview}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                ✕
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {previewTemplate.subject && (
                <div>
                  <div className="text-sm font-medium text-gray-700 mb-2">Subject:</div>
                  <div className="p-3 bg-gray-50 rounded-lg font-medium text-gray-900">
                    {renderPreviewContent({ ...previewTemplate, content: previewTemplate.subject })}
                  </div>
                </div>
              )}

              <div>
                <div className="text-sm font-medium text-gray-700 mb-2">Message:</div>
                <div className="p-4 bg-gray-50 rounded-lg whitespace-pre-wrap text-gray-900">
                  {renderPreviewContent(previewTemplate)}
                </div>
              </div>

              <div>
                <div className="text-sm font-medium text-gray-700 mb-2">Variables Used:</div>
                <div className="flex flex-wrap gap-2">
                  {previewTemplate.variables.map((variable) => (
                    <span
                      key={variable}
                      className="px-3 py-1 bg-purple-100 text-purple-700 text-sm font-mono rounded"
                    >
                      {'{{'}{variable}{'}}'}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-end gap-2 p-6 border-t border-gray-200 bg-gray-50">
              <Button variant="outline" onClick={handleClosePreview}>
                Close
              </Button>
              <Button
                variant="primary"
                onClick={() => {
                  toast('Send test functionality coming soon');
                  handleClosePreview();
                }}
              >
                Send Test
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}

