'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Logo } from '@/components/icons/logo';
import { Boxes, Bot, ShoppingCart, BarChart, Truck, Users, Lightbulb } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

const features = [
  {
    icon: <Boxes className="h-8 w-8 text-primary" />,
    title: 'Smart Inventory',
    description: 'Effortlessly track products and services. Utilize barcode scanning for quick additions and get automated low-stock alerts to prevent stockouts.',
  },
  {
    icon: <ShoppingCart className="h-8 w-8 text-primary" />,
    title: 'Point of Sale (POS)',
    description: 'A fast, modern, and intuitive POS system for handling sales, returns, and customer checkouts with support for cash, credit, and check payments.',
  },
   {
    icon: <Bot className="h-8 w-8 text-primary" />,
    title: 'AI Assistant',
    description: 'Your 24/7 business analyst. Ask any question about your sales, inventory, or customers and get instant, data-driven answers in your own language.',
  },
  {
    icon: <Lightbulb className="h-8 w-8 text-primary" />,
    title: 'AI Price Optimizer',
    description: 'Leverage AI to analyze market data, competitor pricing, and sales trends to suggest the optimal selling price for maximum profitability.',
  },
  {
    icon: <Users className="h-8 w-8 text-primary" />,
    title: 'Customer & Supplier CRM',
    description: 'Manage your contacts, track credit balances for both customers and suppliers, and view complete transaction histories in one place.',
  },
  {
    icon: <BarChart className="h-8 w-8 text-primary" />,
    title: 'Advanced Reporting',
    description: 'Generate detailed financial ledgers and sales reports. Filter by date, type, product, or person, and export your data to CSV for analysis.',
  },
];

export function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
       <style jsx global>{`
        .animated-gradient-border {
          position: relative;
          background-clip: padding-box;
          border: solid 2px transparent;
        }
        .animated-gradient-border::before {
          content: '';
          position: absolute;
          top: 0; right: 0; bottom: 0; left: 0;
          z-index: -1;
          margin: -2px;
          border-radius: inherit;
          background: linear-gradient(to right, #6EE7B7, #3B82F6, #9333EA);
          animation: gradient-animation 4s ease infinite;
          background-size: 200% 200%;
        }
        @keyframes gradient-animation {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes pop-in {
            0% {
                transform: scale(0.9);
                opacity: 0;
            }
            100% {
                transform: scale(1);
                opacity: 1;
            }
        }
        .pop-in-animation {
            animation: pop-in 0.6s ease-out forwards;
        }
      `}</style>
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
          <Link href="/" className="flex items-center gap-2 font-semibold">
            <Logo className="h-8 w-8" />
            <span className="text-xl font-bold">StoreFlex Lite</span>
          </Link>
          <div className="flex items-center gap-2">
            <Button variant="ghost" asChild>
                <Link href="/login">Log In</Link>
            </Button>
            <Button asChild>
                <Link href="/login">Sign Up</Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-20 md:py-32">
          <div className="container mx-auto px-4 text-center md:px-6">
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl bg-clip-text text-transparent bg-gradient-to-r from-primary via-accent-foreground to-primary animate-fade-in-up">
              The Future of Inventory Management is Here
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              StoreFlex Lite combines powerful inventory control with cutting-edge AI analytics to help you streamline operations and maximize profitability.
            </p>
            <div className="mt-8 flex justify-center gap-4 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
              <Button size="lg" asChild className="animated-gradient-border">
                <Link href="/login">Sign Up Now</Link>
              </Button>
            </div>
            <div className="mt-20 pop-in-animation">
                <Card className="max-w-4xl mx-auto text-left overflow-hidden border-2 border-primary/20 shadow-2xl shadow-primary/20">
                    <CardHeader className="bg-gradient-to-r from-primary/10 to-accent/10 p-6">
                        <div className="flex items-center gap-4">
                            <Bot className="h-10 w-10 text-primary" />
                            <div>
                                <CardTitle className="text-2xl md:text-3xl">Meet Your New AI Assistant</CardTitle>
                                <CardContent className="p-0 mt-2 text-muted-foreground">Always-on support and data analysis for your business.</CardContent>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="p-6 grid md:grid-cols-2 gap-6">
                        <div className="space-y-4">
                            <h3 className="font-semibold text-lg">Instant Answers, Any Language</h3>
                            <p className="text-muted-foreground">
                                Ask complex questions about your inventory, sales, or customers. Get immediate, accurate answers in your native language. No more digging through spreadsheets.
                            </p>
                        </div>
                        <div className="space-y-4">
                             <h3 className="font-semibold text-lg">Proactive Business Insights</h3>
                            <p className="text-muted-foreground">
                                Your AI assistant analyzes real-time data to provide insights on your financial health, including payables, receivables, and profit trends, helping you make smarter decisions.
                            </p>
                        </div>
                    </CardContent>
                </Card>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="bg-secondary/50 py-20 md:py-32">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Everything You Need to Run Your Store
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                From stock tracking to AI-powered insights, we&apos;ve got you covered.
              </p>
            </div>
            <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {features.map((feature, index) => (
                 <div key={feature.title} className="animated-gradient-border rounded-lg">
                    <Card className="flex flex-col h-full items-center p-6 text-center">
                    <CardHeader className="p-0">
                        {feature.icon}
                        <CardTitle className="mt-4">{feature.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="p-0 mt-2 flex-grow">
                        <p className="text-muted-foreground">{feature.description}</p>
                    </CardContent>
                    </Card>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 md:py-32">
          <div className="container mx-auto px-4 text-center md:px-6">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Ready to take control of your inventory?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
                Sign up today and experience a smarter way to manage your business.
            </p>
            <div className="mt-8">
              <Button size="lg" asChild>
                <Link href="/login">Sign Up</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-background border-t">
        <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 py-6 sm:flex-row md:px-6">
          <div className="flex items-center gap-2">
            <Logo className="h-6 w-6" />
            <span className="text-sm font-semibold">StoreFlex Lite</span>
          </div>
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} CEYLONAR. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
