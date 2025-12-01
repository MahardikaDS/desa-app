"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  MessageCircle,
  Bot,
  User,
  Sparkles,
  Send,
  Lightbulb,
  Brain,
  Zap
} from "lucide-react";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
}

export default function AIChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Halo! Saya Asisten Desa AI Desa Longkek. Ada yang bisa saya bantu terkait informasi Desa Longkek?',
      sender: 'ai',
      timestamp: new Date(),
    },
    {
      id: '2',
      text: 'Anda bisa bertanya tentang pemerintahan Desa Longkek, UMKM lokal, agenda kegiatan, syarat pembuatan surat, dan informasi lainnya.',
      sender: 'ai',
      timestamp: new Date(),
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<null | HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isLoading) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    // Simulate AI response after delay
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: `Terima kasih atas pertanyaan Anda: "${inputValue}". Ini adalah respon simulasi dari AI. Dalam implementasi sebenarnya, sistem akan mengakses database informasi desa untuk memberikan jawaban yang akurat.`,
        sender: 'ai',
        timestamp: new Date(),
      };
      
      setMessages(prev => [...prev, aiResponse]);
      setIsLoading(false);
    }, 1500);
  };

  const quickQuestions = [
    "Apa saja UMKM lokal di Desa Longkek?",
    "Bagaimana cara membuat surat keterangan di Desa Longkek?",
    "Siapa Kepala Desa Longkek saat ini?",
    "Apa agenda Desa Longkek bulan ini?"
  ];

  const handleQuickQuestion = (question: string) => {
    setInputValue(question);
    const formEvent = new Event('submit', { cancelable: true, bubbles: true });
    const form = new FormData();
    (formEvent as any).target = { elements: { message: { value: question } } };
    handleSend(formEvent as any);
  };

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 },
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-cyan-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-green-500/10 to-blue-500/10 dark:from-green-800/10 dark:to-blue-800/10 z-0" />
        <div className="container mx-auto px-4 sm:px-6 py-16 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <div className="flex justify-center mb-4">
              <div className="bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full p-4">
                <Sparkles className="h-10 w-10 text-white" />
              </div>
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Tanya Desa AI - Desa Longkek
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Asisten AI untuk informasi seputar Desa Longkek. Tanyakan apapun tentang pemerintahan, UMKM, agenda, dan lainnya.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Quick Questions Sidebar */}
          <motion.div 
            className="lg:col-span-1"
            variants={fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            <Card className="p-6 bg-white dark:bg-gray-800 sticky top-24">
              <div className="flex items-center mb-4">
                <Lightbulb className="h-5 w-5 text-yellow-500 mr-2" />
                <h3 className="font-semibold text-gray-900 dark:text-white">Pertanyaan Cepat</h3>
              </div>
              
              <div className="space-y-3">
                {quickQuestions.map((question, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    className="w-full text-left h-auto py-3 px-4 text-sm"
                    onClick={() => handleQuickQuestion(question)}
                  >
                    {question}
                  </Button>
                ))}
              </div>
              
              <div className="mt-8">
                <h4 className="font-medium text-gray-900 dark:text-white mb-3">Tentang Tanya Desa AI - Desa Longkek</h4>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Asisten AI DesaLongkek.id menggunakan teknologi canggih untuk memberikan informasi
                  akurat tentang desa berdasarkan data resmi dan dokumentasi yang tersedia.
                </p>
              </div>
            </Card>
          </motion.div>
          
          {/* Chat Interface */}
          <motion.div 
            className="lg:col-span-3"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            <Card className="h-[600px] flex flex-col bg-white dark:bg-gray-800">
              {/* Chat Header */}
              <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex items-center">
                <div className="bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full p-2 mr-3">
                  <Bot className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h2 className="font-semibold text-gray-900 dark:text-white">Asisten Desa AI</h2>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Online • Siap membantu</p>
                </div>
              </div>
              
              {/* Messages Container */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map((message) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div 
                      className={`max-w-[80%] rounded-2xl p-4 ${
                        message.sender === 'user' 
                          ? 'bg-green-600 text-white rounded-br-none' 
                          : 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white rounded-bl-none'
                      }`}
                    >
                      <div className="flex items-start space-x-2">
                        {message.sender === 'ai' && (
                          <Bot className="h-4 w-4 mt-1 flex-shrink-0" />
                        )}
                        <p>{message.text}</p>
                        {message.sender === 'user' && (
                          <User className="h-4 w-4 mt-1 flex-shrink-0" />
                        )}
                      </div>
                      <p className={`text-xs mt-2 ${message.sender === 'user' ? 'text-green-100' : 'text-gray-500 dark:text-gray-400'}`}>
                        {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </motion.div>
                ))}
                
                {isLoading && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex justify-start"
                  >
                    <div className="max-w-[80%] rounded-2xl rounded-bl-none p-4 bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white">
                      <div className="flex items-center space-x-2">
                        <Bot className="h-4 w-4" />
                        <div className="flex space-x-1">
                          <div className="h-2 w-2 bg-gray-500 dark:bg-gray-300 rounded-full animate-bounce"></div>
                          <div className="h-2 w-2 bg-gray-500 dark:bg-gray-300 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                          <div className="h-2 w-2 bg-gray-500 dark:bg-gray-300 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
                <div ref={messagesEndRef} />
              </div>
              
              {/* Input Area */}
              <div className="p-4 border-t border-gray-200 dark:border-gray-700">
                <form onSubmit={handleSend} className="flex space-x-2">
                  <Input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Tanyakan tentang desa..."
                    className="flex-1"
                    disabled={isLoading}
                  />
                  <Button type="submit" disabled={isLoading || !inputValue.trim()}>
                    {isLoading ? (
                      <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"></div>
                    ) : (
                      <Send className="h-4 w-4" />
                    )}
                  </Button>
                </form>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 text-center">
                  Asisten Desa AI menggunakan data resmi dari pemerintah desa
                </p>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>

      {/* Features Section */}
      <div className="container mx-auto px-4 sm:px-6 py-16">
        <motion.div
          variants={fadeInUp}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Fitur Tanya Desa AI - Desa Longkek
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Asisten AI kami siap membantu Anda dengan berbagai informasi desa
          </p>
        </motion.div>

        <motion.div 
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {[
            { 
              icon: Brain, 
              title: 'Informasi Resmi', 
              description: 'Menggunakan data resmi dari pemerintah desa' 
            },
            { 
              icon: Zap, 
              title: '24/7 Tersedia', 
              description: 'Melayani pertanyaan kapanpun Anda butuh' 
            },
            { 
              icon: MessageCircle, 
              title: 'Berpeluang', 
              description: 'Mudah digunakan dengan antarmuka yang ramah' 
            }
          ].map((feature, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
            >
              <Card className="p-6 text-center bg-white dark:bg-gray-800 h-full">
                <div className="flex justify-center mb-4">
                  <div className="bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full p-3">
                    <feature.icon className="h-6 w-6 text-white" />
                  </div>
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white text-lg">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 mt-2">{feature.description}</p>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* CTA Section */}
      <div className="container mx-auto px-4 sm:px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-green-500 to-blue-500 rounded-2xl p-8 text-center text-white"
        >
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">Butuh Informasi Lain?</h2>
          <p className="text-lg mb-6 max-w-2xl mx-auto">
            Jika Anda tidak menemukan jawaban yang Anda cari, hubungi langsung pemerintah desa
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button asChild className="bg-white text-green-600 hover:bg-gray-100">
              <Link href="/layanan">
                Hubungi Admin
              </Link>
            </Button>
            <Button asChild variant="secondary" className="bg-transparent border-white text-white hover:bg-white/10">
              <Link href="/profil">
                Profil Desa
              </Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}