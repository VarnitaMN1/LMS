import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ThemeToggle } from "@/components/theme-toggle";
import {
  Briefcase,
  GraduationCap,
  FileText,
  Clock,
  BarChart3,
  BookOpen,
  CheckCircle,
  Folder,
  Menu,
  X,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import { useState } from "react";
import heroImage from "@assets/generated_images/Campus_collaboration_scene_6d28290e.png";

export default function Landing() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between px-4 md:px-6">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
              <GraduationCap className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="font-serif text-xl font-semibold">Leave Portal</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <a href="#features" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors" data-testid="link-features">
              Features
            </a>
            <a href="#how-it-works" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors" data-testid="link-how-it-works">
              How It Works
            </a>
            <a href="#faq" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors" data-testid="link-faq">
              FAQ
            </a>
            <ThemeToggle />
            <Button variant="outline" size="sm" data-testid="button-sign-in">
              Sign In
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle />
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t bg-background">
            <nav className="flex flex-col gap-4 p-4">
              <a
                href="#features"
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                onClick={() => setMobileMenuOpen(false)}
                data-testid="link-features-mobile"
              >
                Features
              </a>
              <a
                href="#how-it-works"
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                onClick={() => setMobileMenuOpen(false)}
                data-testid="link-how-it-works-mobile"
              >
                How It Works
              </a>
              <a
                href="#faq"
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                onClick={() => setMobileMenuOpen(false)}
                data-testid="link-faq-mobile"
              >
                FAQ
              </a>
              <Button variant="outline" size="sm" className="w-full" data-testid="button-sign-in-mobile">
                Sign In
              </Button>
            </nav>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden bg-gradient-to-br from-primary/5 to-primary/10">
        <div className="container px-4 md:px-6">
          <div className="grid lg:grid-cols-5 gap-12 items-center">
            {/* Hero Content */}
            <div className="lg:col-span-3 space-y-8">
              <div className="space-y-4">
                <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground">
                  Streamlined Leave Management for Your Institute
                </h1>
                <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl">
                  A comprehensive platform designed for faculty and students to manage leave applications, track status in real-time, and access policies with ease.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/faculty">
                  <Button size="lg" className="w-full sm:w-auto" data-testid="button-faculty-portal">
                    <Briefcase className="mr-2 h-5 w-5" />
                    Faculty Portal
                  </Button>
                </Link>
                <Link href="/student">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto" data-testid="button-student-portal">
                    <GraduationCap className="mr-2 h-5 w-5" />
                    Student Portal
                  </Button>
                </Link>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-4 pt-8">
                <div className="space-y-1" data-testid="stat-active-users">
                  <div className="text-2xl sm:text-3xl font-bold text-foreground">500+</div>
                  <div className="text-xs sm:text-sm text-muted-foreground">Active Users</div>
                </div>
                <div className="space-y-1" data-testid="stat-leaves-processed">
                  <div className="text-2xl sm:text-3xl font-bold text-foreground">2.5k</div>
                  <div className="text-xs sm:text-sm text-muted-foreground">Leaves Processed</div>
                </div>
                <div className="space-y-1" data-testid="stat-avg-response">
                  <div className="text-2xl sm:text-3xl font-bold text-foreground">24h</div>
                  <div className="text-xs sm:text-sm text-muted-foreground">Avg Response</div>
                </div>
              </div>
            </div>

            {/* Hero Image */}
            <div className="lg:col-span-2 hidden lg:block">
              <img
                src={heroImage}
                alt="Campus collaboration"
                className="rounded-2xl shadow-2xl w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Portal Selection Cards */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container px-4 md:px-6">
          <div className="text-center space-y-4 mb-12">
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-foreground">Choose Your Portal</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Select the portal that matches your role to access tailored leave management features
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 md:gap-8 max-w-5xl mx-auto">
            {/* Faculty Portal Card */}
            <Link href="/faculty">
              <Card className="min-h-80 hover-elevate active-elevate-2 transition-all cursor-pointer group" data-testid="card-faculty-portal">
                <CardHeader className="space-y-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 group-hover:bg-primary/20 transition-colors">
                    <Briefcase className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="text-2xl font-semibold">Faculty Portal</CardTitle>
                  <CardDescription className="text-base">
                    Comprehensive leave management for teaching and administrative staff
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline" className="bg-chart-4/10 text-chart-4 border-chart-4/20">
                      Sick Leave
                    </Badge>
                    <Badge variant="outline" className="bg-chart-1/10 text-chart-1 border-chart-1/20">
                      Casual Leave
                    </Badge>
                    <Badge variant="outline" className="bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300 border-purple-200 dark:border-purple-800">
                      Academic Leave
                    </Badge>
                    <Badge variant="outline" className="bg-chart-2/10 text-chart-2 border-chart-2/20">
                      Sabbatical
                    </Badge>
                  </div>
                  <ul className="space-y-2 text-sm text-muted-foreground pt-4">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-chart-2" />
                      <span>Apply for multiple leave types</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-chart-2" />
                      <span>Track approval status in real-time</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-chart-2" />
                      <span>View comprehensive leave history</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </Link>

            {/* Student Portal Card */}
            <Link href="/student">
              <Card className="min-h-80 hover-elevate active-elevate-2 transition-all cursor-pointer group" data-testid="card-student-portal">
                <CardHeader className="space-y-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-chart-5/10 group-hover:bg-chart-5/20 transition-colors">
                    <GraduationCap className="h-8 w-8 text-chart-5" />
                  </div>
                  <CardTitle className="text-2xl font-semibold">Student Portal</CardTitle>
                  <CardDescription className="text-base">
                    Streamlined leave application system designed for students
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline" className="bg-chart-4/10 text-chart-4 border-chart-4/20">
                      Medical Leave
                    </Badge>
                    <Badge variant="outline" className="bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300 border-purple-200 dark:border-purple-800">
                      Academic Leave
                    </Badge>
                    <Badge variant="outline" className="bg-chart-3/10 text-chart-3 border-chart-3/20">
                      Personal Leave
                    </Badge>
                  </div>
                  <ul className="space-y-2 text-sm text-muted-foreground pt-4">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-chart-2" />
                      <span>Quick leave application process</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-chart-2" />
                      <span>Instant status notifications</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-chart-2" />
                      <span>Access academic policies easily</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-16 md:py-24 bg-card">
        <div className="container px-4 md:px-6">
          <div className="text-center space-y-4 mb-12">
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-foreground">Powerful Features</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Everything you need to manage leaves efficiently in one comprehensive platform
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            <Card>
              <CardHeader className="space-y-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <FileText className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Quick Apply</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Submit leave applications in seconds with an intuitive form designed for speed and accuracy
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="space-y-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Clock className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Real-time Status</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Track your leave application status in real-time with instant notifications and updates
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="space-y-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <BarChart3 className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Leave Balance</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  View your available leave balance by category at a glance with clear visual indicators
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="space-y-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <BookOpen className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Policy Library</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Access comprehensive leave policies and guidelines for all leave types in one place
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="space-y-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <CheckCircle className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Approval Workflow</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Transparent approval process with automated routing and multi-level authorization
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="space-y-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Folder className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>History & Reports</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Complete leave history with detailed records and downloadable reports for your reference
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-16 md:py-24 bg-background">
        <div className="container px-4 md:px-6">
          <div className="text-center space-y-4 mb-12">
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-foreground">How It Works</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Simple, transparent process from application to approval
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-4 gap-8">
              {[
                { step: "1", title: "Apply", description: "Submit your leave application with required details" },
                { step: "2", title: "Review", description: "Your request is reviewed by the appropriate authority" },
                { step: "3", title: "Approve", description: "Decision is made and recorded in the system" },
                { step: "4", title: "Notify", description: "You receive instant notification of the decision" },
              ].map((item, index) => (
                <div key={index} className="relative">
                  <div className="flex flex-col items-center text-center space-y-4">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-xl">
                      {item.step}
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </div>
                  </div>
                  {index < 3 && (
                    <div className="hidden md:block absolute top-8 left-full w-full border-t-2 border-dashed border-border -z-10" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-16 md:py-24 bg-card">
        <div className="container px-4 md:px-6">
          <div className="text-center space-y-4 mb-12">
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-foreground">Frequently Asked Questions</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Find answers to common questions about the leave management system
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="space-y-4">
              <AccordionItem value="item-1" className="border rounded-lg px-6 bg-background">
                <AccordionTrigger className="text-left hover:no-underline">
                  How long does it take to process a leave application?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Most leave applications are processed within 24-48 hours. Emergency leave requests are prioritized and typically reviewed within a few hours. You'll receive real-time notifications as your application moves through the approval process.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-2" className="border rounded-lg px-6 bg-background">
                <AccordionTrigger className="text-left hover:no-underline">
                  Can I cancel or modify my leave application?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Yes, you can cancel or modify your application before it's approved. Once approved, you'll need to contact your supervisor or the HR department directly to request changes. Pending applications can be edited or cancelled from your dashboard.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-3" className="border rounded-lg px-6 bg-background">
                <AccordionTrigger className="text-left hover:no-underline">
                  How is my leave balance calculated?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Your leave balance is calculated based on your role and tenure. Faculty members receive annual allocations for each leave type, while students have semester-based limits. The system automatically updates your balance when leaves are approved or completed.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-4" className="border rounded-lg px-6 bg-background">
                <AccordionTrigger className="text-left hover:no-underline">
                  What documents do I need to submit?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Medical leave requires a doctor's certificate. Academic leave may require supporting documents from your department. Casual and personal leave typically don't require documentation unless specified by your department's policy. All policies are available in the Policy Library section.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-5" className="border rounded-lg px-6 bg-background">
                <AccordionTrigger className="text-left hover:no-underline">
                  Who approves my leave application?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  The approval hierarchy depends on your role and leave type. Faculty leaves are typically approved by department heads and deans. Student leaves are approved by academic advisors and department coordinators. The system automatically routes your application to the appropriate approver.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-background">
        <div className="container px-4 md:px-6 py-12 md:py-16">
          <div className="grid md:grid-cols-3 gap-8 md:gap-12">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
                  <GraduationCap className="h-5 w-5 text-primary-foreground" />
                </div>
                <span className="font-serif text-xl font-semibold">Leave Portal</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Streamlined leave management for educational institutions
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-3 text-sm">
                <li>
                  <Link href="/faculty">
                    <a className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-faculty-footer">Faculty Portal</a>
                  </Link>
                </li>
                <li>
                  <Link href="/student">
                    <a className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-student-footer">Student Portal</a>
                  </Link>
                </li>
                <li>
                  <a href="#features" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-features-footer">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#faq" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-faq-footer">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Contact</h3>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li className="flex items-center gap-2" data-testid="text-address">
                  <MapPin className="h-4 w-4" />
                  <span>123 University Ave, Campus</span>
                </li>
                <li className="flex items-center gap-2" data-testid="text-email">
                  <Mail className="h-4 w-4" />
                  <span>leave@institute.edu</span>
                </li>
                <li className="flex items-center gap-2" data-testid="text-phone">
                  <Phone className="h-4 w-4" />
                  <span>+1 (555) 123-4567</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>© 2025 Leave Management System. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
