"use client";

import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Separator } from "@/components/ui/separator";
import { Bot, Zap, Shield, Rocket, MessageSquare, Settings, ArrowRight, Check, Menu, X } from "lucide-react";
import { useState } from "react";

interface Feature {
  icon: React.ReactNode;
  title: string;
  description: string;
}

interface Step {
  number: string;
  title: string;
  description: string;
}

interface PricingPlan {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  popular: boolean;
}

interface FaqItem {
  question: string;
  answer: string;
}

export default function Page() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const features: Feature[] = [
    {
      icon: <Bot className="h-6 w-6 text-blue-600" />,
      title: "AI-Powered Setup",
      description: "Tell Atlas about your business idea and watch as it intelligently configures everything you need to get started.",
    },
    {
      icon: <Zap className="h-6 w-6 text-blue-600" />,
      title: "Instant Automation",
      description: "Automate repetitive tasks from day one. Atlas handles the heavy lifting so you can focus on growing your business.",
    },
    {
      icon: <Shield className="h-6 w-6 text-blue-600" />,
      title: "Enterprise Security",
      description: "Built with security-first principles. Your data is encrypted, protected, and always under your control.",
    },
    {
      icon: <MessageSquare className="h-6 w-6 text-blue-600" />,
      title: "Natural Conversations",
      description: "Interact with Atlas using plain language. No technical jargon required — just describe what you need.",
    },
    {
      icon: <Settings className="h-6 w-6 text-blue-600" />,
      title: "Smart Integrations",
      description: "Connects seamlessly with your favorite tools and platforms. Atlas builds bridges between your existing workflows.",
    },
    {
      icon: <Rocket className="h-6 w-6 text-blue-600" />,
      title: "Launch Faster",
      description: "Go from idea to operational business in minutes, not months. Atlas accelerates every stage of your journey.",
    },
  ];

  const steps: Step[] = [
    {
      number: "01",
      title: "Describe Your Idea",
      description: "Simply tell Atlas about your business concept, goals, and what you need. Use natural language — no technical expertise required.",
    },
    {
      number: "02",
      title: "Atlas Builds Your Setup",
      description: "Atlas analyzes your needs and automatically configures tools, workflows, and systems tailored to your business.",
    },
    {
      number: "03",
      title: "Launch and Grow",
      description: "Start operating immediately with everything in place. Atlas continues to optimize and adapt as your business evolves.",
    },
  ];

  const pricingPlans: PricingPlan[] = [
    {
      name: "Starter",
      price: "$0",
      period: "/month",
      description: "Perfect for exploring what Atlas can do for your next idea.",
      features: [
        "1 project setup",
        "Basic AI assistance",
        "Community support",
        "Standard integrations",
        "7-day history",
      ],
      popular: false,
    },
    {
      name: "Pro",
      price: "$29",
      period: "/month",
      description: "For entrepreneurs ready to build and scale their business.",
      features: [
        "Unlimited projects",
        "Advanced AI capabilities",
        "Priority support",
        "Premium integrations",
        "Unlimited history",
        "Custom workflows",
        "Team collaboration",
      ],
      popular: true,
    },
    {
      name: "Enterprise",
      price: "$99",
      period: "/month",
      description: "For teams that need advanced features and dedicated support.",
      features: [
        "Everything in Pro",
        "Dedicated account manager",
        "Custom AI training",
        "SLA guarantee",
        "Advanced analytics",
        "API access",
        "White-label options",
        "SSO & SAML",
      ],
      popular: false,
    },
  ];

  const faqs: FaqItem[] = [
    {
      question: "What kind of businesses can Atlas help set up?",
      answer: "Atlas is designed to help with virtually any type of business — from e-commerce stores and SaaS products to consulting firms and creative agencies. Simply describe your idea and Atlas will tailor the setup to your specific needs.",
    },
    {
      question: "Do I need technical skills to use Atlasly?",
      answer: "Not at all! Atlas is built for everyone. You communicate in plain language, and Atlas handles all the technical complexity behind the scenes. If you can describe your idea, Atlas can build it.",
    },
    {
      question: "How long does it take to set up a business with Atlas?",
      answer: "Most basic setups are completed within minutes. More complex configurations with multiple integrations and custom workflows may take a few hours, but Atlas works continuously until everything is perfectly configured.",
    },
    {
      question: "Can I change my plan later?",
      answer: "Absolutely! You can upgrade or downgrade your plan at any time. Changes take effect immediately, and billing is prorated so you only pay for what you use.",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-blue-600 flex items-center justify-center">
                <Bot className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">Atlasly</span>
            </div>

            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">Features</a>
              <a href="#how-it-works" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">How It Works</a>
              <a href="#pricing" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">Pricing</a>
              <a href="#faq" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">FAQ</a>
            </div>

            <div className="hidden md:flex items-center gap-3">
              <a href="/login">
                <Button variant="ghost" className="text-sm">Sign In</Button>
              </a>
              <a href="/register">
                <Button className="text-sm bg-blue-600 hover:bg-blue-700">Get Started</Button>
              </a>
            </div>

            <button
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-gray-100 px-4 pb-4">
            <div className="flex flex-col gap-3">
              <a href="#features" className="text-sm text-gray-600 hover:text-gray-900 py-2">Features</a>
              <a href="#how-it-works" className="text-sm text-gray-600 hover:text-gray-900 py-2">How It Works</a>
              <a href="#pricing" className="text-sm text-gray-600 hover:text-gray-900 py-2">Pricing</a>
              <a href="#faq" className="text-sm text-gray-600 hover:text-gray-900 py-2">FAQ</a>
              <Separator />
              <a href="/login">
                <Button variant="ghost" className="w-full text-sm">Sign In</Button>
              </a>
              <a href="/register">
                <Button className="w-full text-sm bg-blue-600 hover:bg-blue-700">Get Started</Button>
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <Badge variant="secondary" className="mb-6 px-4 py-1.5 text-sm">
            Powered by AI
          </Badge>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight max-w-4xl mx-auto">
            Meet Atlas, Your AI Business Assistant
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Tell Atlas about your business idea and watch it set everything up for you. From concept to launch in minutes, not months.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="/register">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-base px-8 py-6">
                Get Started Free
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </a>
            <a href="#how-it-works">
              <Button size="lg" variant="outline" className="text-base px-8 py-6">
                See How It Works
              </Button>
            </a>
          </div>

          {/* Chat Preview */}
          <div className="mt-16 max-w-2xl mx-auto">
            <div className="bg-gray-50 rounded-2xl border border-gray-200 p-6 shadow-lg">
              <div className="flex items-start gap-3">
                <div className="h-10 w-10 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0">
                  <Bot className="h-5 w-5 text-white" />
                </div>
                <div className="text-left">
                  <p className="text-sm font-medium text-gray-900">Atlas</p>
                  <p className="mt-1 text-gray-600">
                    {"Hey! I'm Atlas, your AI assistant. Tell me about your business idea and I'll set everything up for you. What are you building today?"}
                  </p>
                </div>
              </div>
              <div className="mt-4 flex items-center gap-2">
                <div className="flex-1 h-10 rounded-lg bg-white border border-gray-200 flex items-center px-3">
                  <span className="text-sm text-gray-400">Type your business idea...</span>
                </div>
                <Button size="sm" className="bg-blue-600 hover:bg-blue-700">Send</Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">Features</Badge>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Everything You Need to Launch</h2>
            <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
              Atlas combines powerful AI with practical business tools to get you operational faster than ever before.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => (
              <Card key={feature.title} className="border-gray-200 hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="h-12 w-12 rounded-lg bg-blue-50 flex items-center justify-center mb-2">
                    {feature.icon}
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                  <CardDescription className="text-gray-600">{feature.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">How It Works</Badge>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Three Steps to Launch</h2>
            <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
              Getting started with Atlasly is as simple as having a conversation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step) => (
              <div key={step.number} className="relative">
                <div className="text-5xl font-bold text-blue-100 mb-4">{step.number}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">Pricing</Badge>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Simple, Transparent Pricing</h2>
            <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
              Start free and scale as your business grows. No hidden fees, no surprises.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {pricingPlans.map((plan) => (
              <Card
                key={plan.name}
                className={`relative ${plan.popular ? "border-blue-600 border-2 shadow-lg" : "border-gray-200"}`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge className="bg-blue-600 text-white">Most Popular</Badge>
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="text-xl">{plan.name}</CardTitle>
                  <CardDescription>{plan.description}</CardDescription>
                  <div className="mt-4">
                    <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                    <span className="text-gray-600">{plan.period}</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2">
                        <Check className="h-4 w-4 text-blue-600 flex-shrink-0" />
                        <span className="text-sm text-gray-600">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <a href="/register" className="w-full">
                    <Button
                      className={`w-full ${plan.popular ? "bg-blue-600 hover:bg-blue-700" : ""}`}
                      variant={plan.popular ? "default" : "outline"}
                    >
                      Get Started
                    </Button>
                  </a>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">FAQ</Badge>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Frequently Asked Questions</h2>
            <p className="mt-4 text-lg text-gray-600">
              Got questions? We have answers.
            </p>
          </div>

          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={`faq-${index}`} value={`item-${index}`}>
                <AccordionTrigger className="text-left">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-gray-600">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-blue-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">Ready to Build Your Business?</h2>
          <p className="mt-4 text-lg text-blue-100 max-w-2xl mx-auto">
            Join thousands of entrepreneurs who are already using Atlas to turn their ideas into reality. Start for free today.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="/register">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50 text-base px-8 py-6">
                Get Started Free
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </a>
            <a href="/login">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-blue-700 text-base px-8 py-6">
                Sign In
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t border-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-blue-600 flex items-center justify-center">
                <Bot className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">Atlasly</span>
            </div>
            <p className="text-sm text-gray-500">
              {"© 2024 Atlasly. All rights reserved."}
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-sm text-gray-500 hover:text-gray-900">Privacy</a>
              <a href="#" className="text-sm text-gray-500 hover:text-gray-900">Terms</a>
              <a href="#" className="text-sm text-gray-500 hover:text-gray-900">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}