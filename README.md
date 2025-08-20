# 📊 Shopware Analytics Dashboard

Nowoczesny dashboard analityczny dla e-commerce zbudowany w React + TypeScript z pełnym wsparciem dla motywu ciemnego.

![Dashboard Preview](https://img.shields.io/badge/React-18.x-blue?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.x-blue?logo=tailwindcss)
![Vite](https://img.shields.io/badge/Vite-5.x-purple?logo=vite)

## ✨ Funkcjonalności

### 📈 **Komponenty Dashboard**
- **KPI Cards** - Kluczowe wskaźniki wydajności (przychód, zamówienia, konwersja, AOV)
- **Sales Chart** - Interaktywny wykres sprzedaży z inteligentnym grupowaniem danych
- **Line Chart** - Nowoczesny komponent wykresów liniowych z SVG
- **Products Table** - Tabela najlepiej sprzedających się produktów z sortowaniem
- **Abandoned Carts** - Analiza porzuconych koszyków z wizualizacją przyczyn
- **Filter Panel** - Zaawansowane filtrowanie danych (okres, kraj, status, kategoria)

### 🎨 **UI/UX**
- **Dark/Light Mode** - Pełne wsparcie dla motywu ciemnego z smooth transitions
- **Responsive Design** - Mobile-first approach, działa na wszystkich urządzeniach
- **Modern Design** - Czyste, minimalistyczne interfejsy z Tailwind CSS
- **Interactive Elements** - Hover effects, animations, tooltips

### 🤖 **AI Assistant**
- **Chat Interface** - Interaktywny asystent AI z markdown support
- **Context Aware** - Dostęp do danych dashboardu
- **Real-time** - Natychmiastowe odpowiedzi i analizy

## 🚀 Szybki Start

### Wymagania
- Node.js 18+ 
- npm lub yarn

### Instalacja

```bash
# Klonowanie repozytorium
git clone <repository-url>
cd shopware-analytics

# Instalacja zależności
npm install

# Uruchomienie w trybie deweloperskim
npm run dev

# Build produkcyjny
npm run build
```

### Dostępne Skrypty

```bash
npm run dev          # Uruchomienie dev server (localhost:5173)
npm run build        # Build produkcyjny
npm run preview      # Podgląd build'a
npm run lint         # Linting z ESLint
```

## 📁 Struktura Projektu

```
src/
├── components/          # Komponenty React
│   ├── AIAssistant.tsx     # Chat AI
│   ├── AbandonedCarts.tsx  # Porzucone koszyki
│   ├── FilterPanel.tsx     # Panel filtrów
│   ├── Header.tsx          # Nagłówek
│   ├── KPICards.tsx        # Karty KPI
│   ├── LineChart.tsx       # Wykres liniowy
│   ├── ProductsTable.tsx   # Tabela produktów
│   ├── SalesChart.tsx      # Wykres sprzedaży
│   └── ThemeToggle.tsx     # Przełącznik motywów
├── contexts/            # React Contexts
│   └── ThemeContext.tsx    # Context motywów
├── types/              # Definicje TypeScript
│   └── index.ts           # Główne typy
├── utils/              # Narzędzia
│   └── mockData.ts        # Generator danych testowych
├── App.tsx             # Główny komponent
└── main.tsx           # Entry point
```

## 🎯 Kluczowe Komponenty

### SalesChart
Inteligentny wykres sprzedaży z automatycznym grupowaniem:
- **7 dni**: 1 dzień na punkt
- **30 dni**: 2 dni na punkt (15 punktów)
- **90 dni**: 7 dni na punkt (13 punktów)

### LineChart
Nowoczesny komponent wykresów liniowych:
- Pure SVG implementation (bez zewnętrznych bibliotek)
- Smooth curves z Bézier
- Interactive tooltips
- Gradient fills
- Animations

### ThemeContext
System motywów z pełnym wsparciem:
- Automatyczne wykrywanie preferencji systemowych
- Persistent storage w localStorage
- Smooth transitions (200ms)
- Class-based switching

## 🛠️ Technologie

- **React 18** - UI Framework
- **TypeScript** - Type Safety
- **Vite** - Build Tool & Dev Server
- **Tailwind CSS** - Styling Framework
- **Lucide React** - Icon Library
- **React Markdown** - Markdown Rendering

## 📊 Dane i API

Projekt używa generatora danych testowych (`mockData.ts`) który symuluje:
- Dane sprzedażowe z trendem czasowym
- Produkty z kategoriami i ocenami
- Porzucone koszyki z analizą przyczyn
- KPI z procentowymi zmianami

### Przykład użycia danych:

```typescript
import { generateMockData } from './utils/mockData';

const data = generateMockData('30d', {
  country: 'PL',
  status: 'completed',
  category: 'electronics'
});
```

## 🎨 Customizacja

### Kolory i Motywy
Edytuj `tailwind.config.js` aby dostosować paletę kolorów:

```javascript
theme: {
  extend: {
    colors: {
      primary: '#3b82f6',
      secondary: '#10b981'
    }
  }
}
```

### Dodawanie Nowych Komponentów
1. Utwórz komponent w `src/components/`
2. Dodaj odpowiednie typy w `src/types/`
3. Zaimplementuj dark mode support
4. Dodaj do głównego `App.tsx`

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px  
- **Desktop**: > 1024px

Wszystkie komponenty używają mobile-first approach.

## 🔧 Konfiguracja

### ESLint
Projekt używa standardowej konfiguracji ESLint dla React + TypeScript.

### Tailwind CSS
Skonfigurowany z `darkMode: 'class'` dla przełączania motywów.

## 🚀 Deployment

### Netlify/Vercel
```bash
npm run build
# Upload dist/ folder
```

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 5173
CMD ["npm", "run", "preview"]
```

## 🤝 Contributing

1. Fork projektu
2. Utwórz feature branch (`git checkout -b feature/amazing-feature`)
3. Commit zmian (`git commit -m 'Add amazing feature'`)
4. Push do branch (`git push origin feature/amazing-feature`)
5. Otwórz Pull Request

## 📄 Licencja

MIT License - zobacz [LICENSE](LICENSE) dla szczegółów.

## 👨‍💻 Autor

Stworzony z ❤️ dla nowoczesnych aplikacji e-commerce.

---

**Potrzebujesz pomocy?** Otwórz issue lub skontaktuj się z zespołem deweloperskim.
