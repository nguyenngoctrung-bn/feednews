
import { GoogleGenAI } from '@google/genai';
import { Sparkles, Loader2 } from 'lucide-react';
import React, { useState } from 'react';
import { NewsItem } from '../types';

interface GeminiSummarizerProps {
  articles: NewsItem[];
}

const GeminiSummarizer: React.FC<GeminiSummarizerProps> = ({ articles }) => {
  const [summary, setSummary] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const generateSummary = async () => {
    if (articles.length === 0) return;
    setLoading(true);
    try {
      // Fix: Directly use process.env.API_KEY for GoogleGenAI initialization as required.
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const headlines = articles.slice(0, 5).map((a, i) => `${i+1}. ${a.title}`).join('\n');
      
      const prompt = `Bạn là một biên tập viên tin tức chuyên nghiệp ngành Thức ăn Chăn nuôi. 
      Dưới đây là các tiêu đề tin tức nổi bật vừa cập nhật:
      ${headlines}

      Hãy tạo một đoạn tóm tắt ngắn gọn (khoảng 3 câu) bằng tiếng Việt cực kỳ súc tích về xu hướng chính của ngành dựa trên các tin tức này.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
      });

      setSummary(response.text || 'Không thể tạo bản tóm tắt lúc này.');
    } catch (error) {
      console.error('Error generating summary:', error);
      setSummary('Có lỗi xảy ra khi kết nối với AI. Vui lòng thử lại sau.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gradient-to-r from-blue-50 to-amber-50 rounded-lg p-6 border border-blue-100 mb-8 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-amber-500" />
          <h3 className="text-blue-900 font-bold">Điểm tin nhanh bởi Gemini AI</h3>
        </div>
        <button 
          onClick={generateSummary}
          disabled={loading}
          className="bg-blue-900 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-800 transition-colors disabled:opacity-50 flex items-center gap-2"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Tổng hợp ngay'}
        </button>
      </div>
      
      {summary ? (
        <div className="text-gray-700 text-sm leading-relaxed animate-in fade-in duration-700">
          {summary}
        </div>
      ) : (
        <p className="text-gray-500 text-sm italic">
          Nhấn nút để nhận bản tóm tắt các tin tức mới nhất từ hệ thống AI.
        </p>
      )}
    </div>
  );
};

export default GeminiSummarizer;
