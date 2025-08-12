
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Logo } from '@/components/icons/logo';
import { Boxes, Bot, ShoppingCart, BarChart, Truck, Users } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { getUser } from '@/lib/auth';

const features = [
  {
    icon: <Boxes className="h-8 w-8 text-primary" />,
    title: 'Smart Inventory',
    description: 'Track products, manage stock levels with barcode scanning, and get low-stock alerts automatically.',
  },
  {
    icon: <ShoppingCart className="h-8 w-8 text-primary" />,
    title: 'Point of Sale (POS)',
    description: 'A fast and intuitive POS system for handling sales, returns, and customer checkouts with ease.',
  },
  {
    icon: <Truck className="h-8 w-8 text-primary" />,
    title: 'Purchase Management',
    description: 'Record purchases, manage suppliers, and automatically update your stock and cost prices.',
  },
  {
    icon: <Bot className="h-8 w-8 text-primary" />,
    title: 'AI Price Optimizer',
    description: 'Leverage AI to analyze market data and suggest the optimal selling price for your products.',
  },
  {
    icon: <Users className="h-8 w-8 text-primary" />,
    title: 'Customer & Supplier CRM',
    description: 'Manage your contacts, track credit balances, and view complete transaction histories.',
  },
  {
    icon: <BarChart className="h-8 w-8 text-primary" />,
    title: 'Advanced Reporting',
    description: 'Generate detailed financial ledgers and sales reports with powerful filtering and export options.',
  },
];

export async function HomePage() {
  const user = await getUser();
  
  return (
    <div className="flex flex-col min-h-screen bg-secondary/50">
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
          <Link href="/" className="flex items-center gap-2 font-semibold">
            <Logo className="h-8 w-8" />
            <span className="text-xl font-bold">StoreFlex Lite</span>
          </Link>
          <div className="flex items-center gap-2">
            {user ? (
                 <Button asChild>
                    <Link href="/dashboard">Go to Dashboard</Link>
                </Button>
            ) : (
                <>
                    <Button variant="ghost" asChild>
                        <Link href="/login">Log In</Link>
                    </Button>
                    <Button asChild>
                        <Link href="/login">Sign Up</Link>
                    </Button>
                </>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-20 md:py-32">
          <div className="container mx-auto px-4 text-center md:px-6">
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
              The Future of Inventory Management is Here
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
              StoreFlex Lite combines powerful inventory control with cutting-edge AI analytics to help you streamline operations and maximize profitability.
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <Button size="lg" asChild>
                <Link href="/login">Get Started for Free</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                 <a href="#features">Explore Features</a>
              </Button>
            </div>
             <div className="mt-16">
                <Image 
                    src="https://i.postimg.cc/135jJkKN/Group-1.png"
                    width={1000}
                    height={600}
                    alt="StoreFlex Lite Dashboard"
                    className="rounded-xl shadow-2xl mx-auto"
                    data-ai-hint="dashboard"
                />
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="bg-background py-20 md:py-32">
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
              {features.map((feature) => (
                <Card key={feature.title} className="flex flex-col items-center p-6 text-center">
                  <CardHeader className="p-0">
                    {feature.icon}
                    <CardTitle className="mt-4">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="p-0 mt-2">
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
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
                <Link href="/login">Sign Up Now</Link>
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
