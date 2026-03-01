import React, { useState, useEffect } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import axios from "axios";
import { Toaster, toast } from "sonner";
import { Button } from "./components/ui/button";
import { Input } from "./components/ui/input";
import { Progress } from "./components/ui/progress";
import { Card, CardContent } from "./components/ui/card";
import { 
  Leaf, 
  Sun, 
  ShieldCheck, 
  Sprout, 
  Droplets, 
  Thermometer, 
  ChevronRight, 
  ChevronLeft,
  Phone,
  MapPin,
  User,
  Check,
  Flower2,
  Salad,
  TreeDeciduous,
  Snowflake,
  Wallet,
  Settings,
  Clock,
  Gift
} from "lucide-react";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

// Quiz Questions Data
const QUIZ_STEPS = [
  {
    id: "purpose",
    question: "Для чего вам нужна теплица?",
    subtitle: "Выберите основное назначение",
    options: [
      { id: "vegetables", label: "Овощи", icon: Salad, description: "Помидоры, огурцы, перец" },
      { id: "flowers", label: "Цветы", icon: Flower2, description: "Розы, тюльпаны, хризантемы" },
      { id: "seedlings", label: "Рассада", icon: Sprout, description: "Выращивание рассады весной" },
      { id: "all", label: "Всё вместе", icon: TreeDeciduous, description: "Универсальное использование" }
    ]
  },
  {
    id: "size",
    question: "Какой размер теплицы вам подходит?",
    subtitle: "Выберите оптимальный размер для вашего участка",
    options: [
      { id: "3x4", label: "3×4 метра", icon: null, description: "Компактная, для небольшого участка", size: "12 м²" },
      { id: "3x6", label: "3×6 метров", icon: null, description: "Оптимальный выбор для семьи", size: "18 м²" },
      { id: "3x8", label: "3×8 метров", icon: null, description: "Просторная теплица", size: "24 м²" },
      { id: "3x10", label: "3×10 метров", icon: null, description: "Максимальный урожай", size: "30 м²" }
    ]
  },
  {
    id: "durability",
    question: "Какие зимы в вашем регионе?",
    subtitle: "Это поможет подобрать прочность каркаса",
    options: [
      { id: "standard", label: "Обычные зимы", icon: Sun, description: "Умеренный снежный покров" },
      { id: "reinforced", label: "Снежные зимы", icon: Snowflake, description: "Много снега, нужен усиленный каркас" }
    ]
  },
  {
    id: "budget",
    question: "Какой у вас бюджет?",
    subtitle: "Выберите комфортный диапазон цен",
    options: [
      { id: "under25", label: "До 25 000 ₽", icon: Wallet, description: "Базовые модели" },
      { id: "25to30", label: "25 000 – 30 000 ₽", icon: Wallet, description: "Оптимальное соотношение цена/качество" },
      { id: "over30", label: "Более 30 000 ₽", icon: Wallet, description: "Премиальные модели" }
    ]
  },
  {
    id: "options",
    question: "Нужны ли дополнительные опции?",
    subtitle: "Можно выбрать несколько или пропустить",
    multiple: true,
    options: [
      { id: "auto_vent", label: "Автоматическая форточка", icon: Settings, description: "Проветривание без участия" },
      { id: "auto_water", label: "Система автополива", icon: Droplets, description: "Капельный полив" },
      { id: "thermometer", label: "Термометр", icon: Thermometer, description: "Контроль температуры" }
    ]
  }
];

// Cities in the region
const CITIES = [
  "Туймазы", "Октябрьский", "Белебей", "Бавлы", "Азнакаево", 
  "Бакалы", "Шаран", "Буздяк", "Бугульма", "Лениногорск"
];

// Countdown Timer Component
const CountdownTimer = () => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  
  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date();
      const dayOfWeek = now.getDay();
      const daysUntilSunday = dayOfWeek === 0 ? 0 : 7 - dayOfWeek;
      
      const endOfWeek = new Date(now);
      endOfWeek.setDate(now.getDate() + daysUntilSunday);
      endOfWeek.setHours(23, 59, 59, 999);
      
      const difference = endOfWeek - now;
      
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        });
      }
    };
    
    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(timer);
  }, []);
  
  const TimeBlock = ({ value, label }) => (
    <div className="flex flex-col items-center">
      <div className="bg-white/20 backdrop-blur-sm rounded-lg px-3 py-2 min-w-[60px]">
        <span className="text-2xl md:text-3xl font-bold text-white">
          {String(value).padStart(2, '0')}
        </span>
      </div>
      <span className="text-xs text-white/80 mt-1">{label}</span>
    </div>
  );
  
  return (
    <div className="bg-accent rounded-2xl p-4 md:p-6 mb-8 animate-fade-in" data-testid="promo-timer">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-white/20 rounded-full">
            <Gift className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-lg md:text-xl font-bold text-white">
              Форточка в подарок!
            </h3>
            <p className="text-white/90 text-sm">
              Акция действует до конца недели
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <Clock className="w-5 h-5 text-white/80" />
          <div className="flex gap-2">
            <TimeBlock value={timeLeft.days} label="дн" />
            <span className="text-2xl text-white/60 self-start mt-2">:</span>
            <TimeBlock value={timeLeft.hours} label="час" />
            <span className="text-2xl text-white/60 self-start mt-2">:</span>
            <TimeBlock value={timeLeft.minutes} label="мин" />
            <span className="text-2xl text-white/60 self-start mt-2">:</span>
            <TimeBlock value={timeLeft.seconds} label="сек" />
          </div>
        </div>
      </div>
    </div>
  );
};

// Quiz Option Component
const QuizOption = ({ option, selected, onClick, isMultiple }) => {
  const Icon = option.icon;
  const isSelected = isMultiple ? selected?.includes(option.id) : selected === option.id;
  
  return (
    <div
      data-testid={`quiz-option-${option.id}`}
      onClick={onClick}
      className={`quiz-option ${isSelected ? 'selected' : ''}`}
    >
      <div className="flex items-start gap-4">
        {Icon && (
          <div className={`p-3 rounded-xl transition-colors duration-300 ${isSelected ? 'bg-primary text-white' : 'bg-primary/10 text-primary'}`}>
            <Icon className="w-6 h-6" />
          </div>
        )}
        <div className="flex-1">
          <h3 className="font-semibold text-lg text-foreground">{option.label}</h3>
          <p className="text-muted-foreground text-sm mt-1">{option.description}</p>
          {option.size && (
            <span className="inline-block mt-2 px-3 py-1 bg-secondary/20 text-secondary-foreground rounded-full text-xs font-medium">
              {option.size}
            </span>
          )}
        </div>
      </div>
      {isSelected && (
        <div className="absolute top-3 right-3 w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center">
          <Check className="w-4 h-4" />
        </div>
      )}
    </div>
  );
};

// Contact Form Component
const ContactForm = ({ formData, setFormData, onSubmit, isLoading }) => {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="text-center mb-8">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
          Почти готово!
        </h2>
        <p className="text-muted-foreground text-lg">
          Оставьте контакты и мы подберём идеальную теплицу
        </p>
      </div>
      
      <div className="space-y-4">
        <div className="relative">
          <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            data-testid="contact-name"
            type="text"
            placeholder="Ваше имя"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="pl-12 h-14 text-lg rounded-xl"
          />
        </div>
        
        <div className="relative">
          <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            data-testid="contact-phone"
            type="tel"
            placeholder="+7 (___) ___-__-__"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className="pl-12 h-14 text-lg rounded-xl"
          />
        </div>
        
        <div className="relative">
          <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            data-testid="contact-city"
            type="text"
            placeholder="Укажите ваш населённый пункт"
            value={formData.city}
            onChange={(e) => setFormData({ ...formData, city: e.target.value })}
            className="pl-12 h-14 text-lg rounded-xl"
          />
        </div>
      </div>
      
      <Button
        data-testid="submit-btn"
        onClick={onSubmit}
        disabled={isLoading || !formData.name || !formData.phone || !formData.city}
        className="w-full h-14 text-lg font-semibold rounded-full bg-primary hover:bg-primary/90 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
      >
        {isLoading ? "Отправляем..." : "Получить рекомендацию"}
      </Button>
      
      <p className="text-center text-sm text-muted-foreground">
        Нажимая кнопку, вы соглашаетесь на обработку персональных данных
      </p>
    </div>
  );
};

// Result Component
const ResultPage = ({ result, onRestart }) => {
  if (!result) return null;
  
  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8 animate-slide-up">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-primary/10 rounded-full mb-6">
            <Check className="w-10 h-10 text-primary" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
            Отлично, {result.name}!
          </h1>
          <p className="text-muted-foreground text-lg">
            Мы подобрали идеальную теплицу для вас
          </p>
        </div>
        
        <Card className="overflow-hidden rounded-2xl shadow-xl animate-scale-in">
          <div className="relative h-64 overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=800"
              alt="Теплица"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4">
              <span className="inline-block px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-sm font-medium mb-2">
                Рекомендация
              </span>
              <h2 className="text-2xl font-bold text-white">
                Теплица "{result.recommended_model}"
              </h2>
            </div>
          </div>
          
          <CardContent className="p-6 space-y-4">
            <div className="flex items-center gap-2 text-primary">
              <ShieldCheck className="w-5 h-5" />
              <span className="font-medium">Гарантия до 10 лет</span>
            </div>
            
            <div className="grid grid-cols-2 gap-4 py-4 border-y border-border">
              <div>
                <p className="text-sm text-muted-foreground">Ваш город</p>
                <p className="font-semibold">{result.city}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Телефон</p>
                <p className="font-semibold">{result.phone}</p>
              </div>
            </div>
            
            <div className="bg-primary/5 p-4 rounded-xl">
              <p className="text-sm text-muted-foreground mb-2">Что дальше?</p>
              <p className="text-foreground">
                Наш менеджер свяжется с вами в ближайшее время для уточнения деталей и расчёта точной стоимости.
              </p>
            </div>
            
            <div className="flex gap-3 pt-4">
              <Button
                data-testid="call-btn"
                asChild
                className="flex-1 h-12 rounded-full bg-primary hover:bg-primary/90"
              >
                <a href="tel:+79273482430">
                  <Phone className="w-4 h-4 mr-2" />
                  Позвонить
                </a>
              </Button>
              <Button
                data-testid="restart-btn"
                variant="outline"
                onClick={onRestart}
                className="flex-1 h-12 rounded-full"
              >
                Пройти заново
              </Button>
            </div>
          </CardContent>
        </Card>
        
        <p className="text-center text-sm text-muted-foreground mt-8">
          Теплицы на дом • Туймазы • +7 (927) 348-24-30
        </p>
      </div>
    </div>
  );
};

// Main Quiz Page
const QuizPage = () => {
  const [currentStep, setCurrentStep] = useState(-1); // -1 for landing
  const [answers, setAnswers] = useState({
    purpose: "",
    size: "",
    durability: "",
    budget: "",
    options: []
  });
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    city: ""
  });
  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  
  const totalSteps = QUIZ_STEPS.length + 1; // +1 for contact form
  const progress = currentStep >= 0 ? ((currentStep + 1) / totalSteps) * 100 : 0;
  
  const handleOptionSelect = (stepId, optionId, isMultiple) => {
    if (isMultiple) {
      const currentOptions = answers[stepId] || [];
      const newOptions = currentOptions.includes(optionId)
        ? currentOptions.filter(id => id !== optionId)
        : [...currentOptions, optionId];
      setAnswers({ ...answers, [stepId]: newOptions });
    } else {
      setAnswers({ ...answers, [stepId]: optionId });
    }
  };
  
  const canProceed = () => {
    if (currentStep < 0) return true;
    if (currentStep >= QUIZ_STEPS.length) return true;
    
    const step = QUIZ_STEPS[currentStep];
    if (step.multiple) return true; // Options are optional
    return answers[step.id] !== "";
  };
  
  const handleNext = () => {
    if (currentStep < QUIZ_STEPS.length) {
      setCurrentStep(currentStep + 1);
    }
  };
  
  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    } else if (currentStep === 0) {
      setCurrentStep(-1);
    }
  };
  
  const handleSubmit = async () => {
    setIsLoading(true);
    try {
      const response = await axios.post(`${API}/leads`, {
        name: formData.name,
        phone: formData.phone,
        city: formData.city,
        quiz_answers: answers
      });
      
      setResult(response.data);
      toast.success("Заявка отправлена! Мы скоро свяжемся с вами.");
    } catch (error) {
      console.error("Error submitting lead:", error);
      toast.error("Произошла ошибка. Попробуйте ещё раз.");
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleRestart = () => {
    setCurrentStep(-1);
    setAnswers({
      purpose: "",
      size: "",
      durability: "",
      budget: "",
      options: []
    });
    setFormData({ name: "", phone: "", city: "" });
    setResult(null);
  };
  
  // Show result page
  if (result) {
    return <ResultPage result={result} onRestart={handleRestart} />;
  }
  
  // Landing page
  if (currentStep === -1) {
    return (
      <div className="min-h-screen">
        {/* Hero Section */}
        <section className="relative min-h-[90vh] flex items-center">
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=1920')" }}
          />
          <div className="hero-overlay absolute inset-0" />
          
          <div className="relative z-10 w-full px-6 md:px-12 lg:px-24 py-12">
            <div className="max-w-3xl">
              <span className="inline-block px-4 py-2 bg-white/20 backdrop-blur-sm text-white rounded-full text-sm font-medium mb-6 animate-fade-in">
                🎁 Форточка и крепёж в подарок
              </span>
              
              <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-6 animate-slide-up">
                Подберите идеальную теплицу
                <span className="block text-secondary">за 2 минуты</span>
              </h1>
              
              <p className="text-xl text-white/90 mb-8 max-w-xl animate-slide-up stagger-1">
                Ответьте на 5 простых вопросов и получите персональную рекомендацию с расчётом стоимости
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 animate-slide-up stagger-2">
                <Button
                  data-testid="start-quiz-btn"
                  onClick={() => setCurrentStep(0)}
                  className="h-14 px-8 text-lg font-semibold rounded-full bg-secondary text-secondary-foreground hover:bg-secondary/90 transition-all duration-300 hover:scale-105 active:scale-95 btn-pulse"
                >
                  Начать подбор
                  <ChevronRight className="w-5 h-5 ml-2" />
                </Button>
                
                <Button
                  data-testid="call-hero-btn"
                  variant="outline"
                  asChild
                  className="h-14 px-8 text-lg font-semibold rounded-full bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20"
                >
                  <a href="tel:+79273482430">
                    <Phone className="w-5 h-5 mr-2" />
                    +7 (927) 348-24-30
                  </a>
                </Button>
              </div>
              
              <div className="flex items-center gap-6 mt-12 animate-fade-in stagger-3">
                <div className="flex items-center gap-2 text-white/80">
                  <ShieldCheck className="w-5 h-5" />
                  <span>Гарантия 10 лет</span>
                </div>
                <div className="flex items-center gap-2 text-white/80">
                  <Leaf className="w-5 h-5" />
                  <span>От производителя</span>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        {/* Features Section */}
        <section className="py-20 px-6 md:px-12 lg:px-24 bg-background">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
              Почему выбирают нас
            </h2>
            <p className="text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
              Производим и устанавливаем теплицы в Башкортостане и Татарстане с 2015 года
            </p>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="feature-card">
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                  <ShieldCheck className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Гарантия до 10 лет</h3>
                <p className="text-muted-foreground">
                  Уверены в качестве — даём расширенную гарантию на каркас и поликарбонат
                </p>
              </div>
              
              <div className="feature-card">
                <div className="w-14 h-14 bg-secondary/20 rounded-xl flex items-center justify-center mb-6">
                  <Sun className="w-7 h-7 text-secondary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Бесплатная доставка</h3>
                <p className="text-muted-foreground">
                  Доставим и установим теплицу бесплатно по всему Башкортостану и Татарстану
                </p>
              </div>
              
              <div className="feature-card">
                <div className="w-14 h-14 bg-accent/20 rounded-xl flex items-center justify-center mb-6">
                  <Sprout className="w-7 h-7 text-accent" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Своё производство</h3>
                <p className="text-muted-foreground">
                  Изготавливаем теплицы на своём заводе — цены без посредников
                </p>
              </div>
            </div>
          </div>
        </section>
        
        {/* Models Preview */}
        <section className="py-20 px-6 md:px-12 lg:px-24 bg-muted">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
              Наши модели
            </h2>
            <p className="text-muted-foreground text-center mb-12">
              От базовых до премиальных — найдём вариант под ваш бюджет
            </p>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { name: "Стандарт", price: "от 20 000 ₽", frame: "20x20, шаг 1м" },
                { name: "Стандарт Усиленная", price: "от 21 500 ₽", frame: "20x20, шаг 65см" },
                { name: "Богатырь", price: "от 23 500 ₽", frame: "25x25, шаг 65см" },
                { name: "Премиум", price: "от 29 000 ₽", frame: "40x20, шаг 65см", popular: true },
                { name: "Домиком", price: "от 32 000 ₽", frame: "Прямостенная" }
              ].map((model, index) => (
                <Card 
                  key={model.name}
                  className={`relative overflow-hidden rounded-xl transition-all duration-300 hover:shadow-lg ${model.popular ? 'ring-2 ring-primary' : ''}`}
                >
                  {model.popular && (
                    <span className="absolute top-3 right-3 px-3 py-1 bg-primary text-white text-xs font-medium rounded-full">
                      Хит продаж
                    </span>
                  )}
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold mb-2">{model.name}</h3>
                    <p className="text-2xl font-bold text-primary mb-2">{model.price}</p>
                    <p className="text-sm text-muted-foreground">Каркас: {model.frame}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
            
            <div className="text-center mt-12">
              <Button
                data-testid="start-quiz-models-btn"
                onClick={() => setCurrentStep(0)}
                className="h-14 px-8 text-lg font-semibold rounded-full bg-primary hover:bg-primary/90"
              >
                Подобрать теплицу
                <ChevronRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
          </div>
        </section>
        
        {/* Footer */}
        <footer className="py-12 px-6 md:px-12 lg:px-24 bg-foreground text-background">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-center gap-6">
              <div>
                <h3 className="text-xl font-bold mb-2">Теплицы на дом</h3>
                <p className="text-background/70">Качественные теплицы от производителя</p>
              </div>
              
              <div className="flex items-center gap-6">
                <a href="tel:+79273482430" className="flex items-center gap-2 hover:text-secondary transition-colors">
                  <Phone className="w-5 h-5" />
                  +7 (927) 348-24-30
                </a>
              </div>
            </div>
            
            <div className="mt-8 pt-8 border-t border-background/20 text-center text-sm text-background/60">
              <p>Доставка: Туймазы • Октябрьский • Белебей • Бавлы • Азнакаево • Бакалы • Шаран • Буздяк • Бугульма</p>
            </div>
          </div>
        </footer>
      </div>
    );
  }
  
  // Quiz steps
  const isContactStep = currentStep >= QUIZ_STEPS.length;
  const currentQuizStep = !isContactStep ? QUIZ_STEPS[currentStep] : null;
  
  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm text-muted-foreground">
              {isContactStep ? "Контактные данные" : `Шаг ${currentStep + 1} из ${QUIZ_STEPS.length}`}
            </span>
            <span className="text-sm font-medium text-primary">
              {Math.round(progress)}%
            </span>
          </div>
          <Progress value={progress} className="h-2" data-testid="quiz-progress" />
        </div>
        
        {/* Content */}
        <Card className="rounded-2xl shadow-lg">
          <CardContent className="p-6 md:p-8">
            {!isContactStep ? (
              <div className="space-y-6 animate-fade-in" key={currentStep}>
                <div className="text-center mb-8">
                  <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                    {currentQuizStep.question}
                  </h2>
                  <p className="text-muted-foreground">
                    {currentQuizStep.subtitle}
                  </p>
                </div>
                
                <div className="space-y-3">
                  {currentQuizStep.options.map((option, index) => (
                    <QuizOption
                      key={option.id}
                      option={option}
                      selected={answers[currentQuizStep.id]}
                      onClick={() => handleOptionSelect(currentQuizStep.id, option.id, currentQuizStep.multiple)}
                      isMultiple={currentQuizStep.multiple}
                    />
                  ))}
                </div>
              </div>
            ) : (
              <ContactForm
                formData={formData}
                setFormData={setFormData}
                onSubmit={handleSubmit}
                isLoading={isLoading}
              />
            )}
          </CardContent>
        </Card>
        
        {/* Navigation */}
        {!isContactStep && (
          <div className="flex justify-between mt-6">
            <Button
              data-testid="quiz-back-btn"
              variant="ghost"
              onClick={handleBack}
              className="h-12 px-6 rounded-full"
            >
              <ChevronLeft className="w-5 h-5 mr-2" />
              Назад
            </Button>
            
            <Button
              data-testid="quiz-next-btn"
              onClick={handleNext}
              disabled={!canProceed()}
              className="h-12 px-8 rounded-full bg-primary hover:bg-primary/90"
            >
              {currentStep === QUIZ_STEPS.length - 1 ? "Далее" : "Продолжить"}
              <ChevronRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

function App() {
  return (
    <div className="App">
      <Toaster position="top-center" richColors />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<QuizPage />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
