import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, Send, Bot, User, X } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import type { DashboardData } from '../types';

interface AIAssistantProps {
  data: DashboardData;
  isOpen: boolean;
  onToggle: () => void;
}

interface Message {
  id: string;
  type: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export function AIAssistant({ data, isOpen, onToggle }: AIAssistantProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'assistant',
      content: '👋 Cześć! Jestem Twoim asystentem analitycznym. Mogę pomóc Ci zrozumieć dane sprzedażowe i trendy. Zapytaj mnie o cokolwiek!',
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const generateInsight = (query: string): string => {
    const lowerQuery = query.toLowerCase();

    const revenueChange = data?.kpis?.revenueChange ?? 0;
    const ordersChange = data?.kpis?.ordersChange ?? 0;
    const aovChange = data?.kpis?.avgOrderValueChange ?? 0;

    if (
      lowerQuery.includes('jak mi idzie') ||
      lowerQuery.includes('sprzedaż') ||
      lowerQuery.includes('podsumowanie')
    ) {
      return `📊 **Szybki przegląd kondycji sklepu:**

${revenueChange >= 0 ? '✅' : '⚠️'} **Przychód:** ${data?.kpis?.revenue?.toLocaleString('pl-PL')} zł (${revenueChange >= 0 ? '+' : ''}${revenueChange.toFixed(1)}%)

${ordersChange >= 0 ? '✅' : '⚠️'} **Zamówienia:** ${data?.kpis?.orders?.toLocaleString('pl-PL')} (${ordersChange >= 0 ? '+' : ''}${ordersChange.toFixed(1)}%)

${aovChange >= 0 ? '✅' : '⚠️'} **AOV:** ${data?.kpis?.avgOrderValue?.toLocaleString('pl-PL')} zł (${aovChange >= 0 ? '+' : ''}${aovChange.toFixed(1)}%)

**💡 Kluczowy insight:** ${
        revenueChange > 5
          ? 'Świetny wzrost! Kontynuuj obecną strategię.'
          : revenueChange < -5
          ? 'Spadek wymaga uwagi. Sprawdź kampanie marketingowe.'
          : 'Stabilna sytuacja, szukaj możliwości wzrostu.'
      }`;
    }

    if (lowerQuery.includes('top') || lowerQuery.includes('najlepsze') || lowerQuery.includes('produkty')) {
      const topProducts = data?.topProducts?.slice(0, 3) ?? [];
      if (topProducts.length === 0) return 'Brak danych o produktach.';

      return `🏆 **Top 3 produkty:**

${topProducts
  .map(
    (product, index) =>
      `${index + 1}. **${product.name}** - ${product.revenue.toLocaleString('pl-PL')} zł (${product.quantity} szt.)`
  )
  .join('\n')}

**💡 Rekomendacja:** ${topProducts[0].name} generuje największy przychód. Rozważ zwiększenie jego promocji lub cross-selling.`;
    }

    if (lowerQuery.includes('koszyk') || lowerQuery.includes('porzucone') || lowerQuery.includes('abandoned')) {
      const carts = data?.abandonedCarts ?? { totalCarts: 0, totalValue: 0, reasons: [] };
      const mainReason = carts.reasons?.[0] ?? { reason: 'Brak danych', percentage: 0 };

      return `🛒 **Analiza porzuconych koszyków:**

📈 **Liczba:** ${carts.totalCarts} koszyków  
💰 **Stracona wartość:** ${carts.totalValue?.toLocaleString('pl-PL')} zł  

**🎯 Główna przyczyna:** ${mainReason.reason} (${mainReason.percentage}%)

**💡 Rekomendacja:** ${
        mainReason.reason.includes('dostaw')
          ? 'Wprowadź darmową dostawę od określonej kwoty lub promocję "darmowa dostawa".'
          : 'Uprość proces płatności i dodaj więcej opcji płatności.'
      }`;
    }

    if (lowerQuery.includes('konwersja') || lowerQuery.includes('conversion')) {
      const conversion = data?.kpis?.conversion ?? 0;
      const change = data?.kpis?.conversionChange ?? 0;

      return `🎯 **Analiza konwersji:**

📊 **Aktualna konwersja:** ${conversion.toFixed(1)}% (${change >= 0 ? '+' : ''}${change.toFixed(1)}%)

**Benchmark e-commerce:** 2-3% (${conversion > 3 ? '✅ Powyżej średniej!' : conversion > 2 ? '✅ W normie' : '⚠️ Poniżej średniej'})

**💡 Rekomendacja:** ${
        conversion < 2
          ? 'Zoptymalizuj ścieżkę zakupową i dodaj social proof.'
          : 'Świetna konwersja! Testuj A/B różne wersje produktów.'
      }`;
    }

    if (lowerQuery.includes('trend') || lowerQuery.includes('wzrost') || lowerQuery.includes('spadek')) {
      const recentSales = data?.salesChart?.slice(-7) ?? [];
      const avgRecent = recentSales.reduce((sum, day) => sum + day.revenue, 0) / (recentSales.length || 1);
      const previousWeek = data?.salesChart?.slice(-14, -7) ?? [];
      const avgPrevious = previousWeek.reduce((sum, day) => sum + day.revenue, 0) / (previousWeek.length || 1);
      const weeklyChange = ((avgRecent - avgPrevious) / (avgPrevious || 1)) * 100;

      return `📈 **Analiza trendów (ostatnie 7 dni):**

${weeklyChange >= 0 ? '✅' : '⚠️'} **Średni dzienny przychód:** ${avgRecent.toLocaleString('pl-PL')} zł  
📊 **Zmiana vs poprzedni tydzień:** ${weeklyChange >= 0 ? '+' : ''}${weeklyChange.toFixed(1)}%

**💡 Insight:** ${
        weeklyChange > 10
          ? 'Silny trend wzrostowy! Zwiększ budżet na marketing.'
          : weeklyChange < -10
          ? 'Spadkowy trend. Sprawdź konkurencję i uruchom promocje.'
          : 'Stabilny trend. Szukaj nowych kanałów wzrostu.'
      }`;
    }

    return `🤖 Rozumiem Twoje pytanie! Oto co mogę dla Ciebie przeanalizować:

📊 **Dostępne analizy:**  
• Ogólna kondycja sprzedaży  
• Top produkty i kategorie  
• Analiza porzuconych koszyków  
• Trendy i konwersja  
• Porównania okresów  

**Przykładowe pytania:**  
• "Jak mi idzie sprzedaż?"  
• "Pokaż top produkty"  
• "Analiza porzuconych koszyków"  
• "Jakie są trendy?"`;
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const query = inputValue;
    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: query,
      timestamp: new Date()
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    setTimeout(() => {
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'assistant',
        content: generateInsight(query),
        timestamp: new Date()
      };

      setMessages((prev) => [...prev, assistantMessage]);
      setIsTyping(false);
    }, 1200);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const quickQuestions = ['Jak mi idzie sprzedaż?', 'Pokaż top produkty', 'Analiza porzuconych koszyków', 'Jakie są trendy?'];

  if (!isOpen) {
    return (
      <button
        onClick={onToggle}
        className="fixed bottom-6 right-6 w-14 h-14 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-110 z-50"
        aria-label="Otwórz asystenta AI"
      >
        <MessageCircle className="w-6 h-6" />
      </button>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 w-96 h-[600px] bg-white rounded-xl shadow-2xl border border-gray-200 flex flex-col z-50">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-blue-600 text-white rounded-t-xl">
        <div className="flex items-center space-x-2">
          <Bot className="w-5 h-5" />
          <div>
            <h3 className="font-semibold">AI Analytics Assistant</h3>
            <p className="text-xs text-blue-100">Shopware 6 Expert</p>
          </div>
        </div>
        <button onClick={onToggle} className="p-1 hover:bg-blue-700 rounded-lg transition-colors" aria-label="Zamknij">
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div key={message.id} className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div
              className={`max-w-[80%] p-3 rounded-lg ${
                message.type === 'user' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-900'
              }`}
            >
              {message.type === 'assistant' ? (
                <div className="prose prose-sm max-w-none">
                  <ReactMarkdown>
                    {message.content}
                  </ReactMarkdown>
                </div>
              ) : (
                <div>
                  {message.content}
                  <div className="text-xs opacity-70 mt-1">
                    {new Date(message.timestamp).toLocaleTimeString('pl-PL', {
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-gray-100 p-3 rounded-lg">
              <div className="flex items-center space-x-2">
                <Bot className="w-4 h-4 text-blue-600" />
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                  <div
                    className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                    style={{ animationDelay: '0.1s' }}
                  ></div>
                  <div
                    className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                    style={{ animationDelay: '0.2s' }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Questions */}
      {messages.length === 1 && (
        <div className="px-4 pb-2">
          <p className="text-xs text-gray-500 mb-2">Szybkie pytania:</p>
          <div className="flex flex-wrap gap-1">
            {quickQuestions.map((question) => (
              <button
                key={question}
                onClick={() => {
                  setInputValue(question);
                  setTimeout(handleSendMessage, 100);
                }}
                className="text-xs px-2 py-1 bg-blue-50 text-blue-600 rounded-full hover:bg-blue-100 transition-colors"
              >
                {question}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <div className="p-4 border-t border-gray-200">
        <div className="flex space-x-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Zapytaj o analizy, trendy, produkty..."
            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
            disabled={isTyping}
          />
          <button
            onClick={handleSendMessage}
            disabled={!inputValue.trim() || isTyping}
            className="px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
