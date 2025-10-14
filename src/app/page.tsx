import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ShieldCheck, Search, FileText } from "lucide-react";
import { Header } from "@/components/header";

export default function LandingPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-background dark:bg-gray-900/20 py-20 md:py-32">
          <div className="container mx-auto px-4 md:px-6 text-center">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-4">
              Uncover the Truth in Your WhatsApp Chats
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
              AI-powered forensic analysis to detect criminal activity, threats, and fraud in your chat logs.
            </p>
            <Link href="/analyze">
              <Button size="lg">
                Start Analysis
              </Button>
            </Link>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 md:py-24 bg-secondary dark:bg-background">
          <div className="container mx-auto px-4 md:px-6">
            <h2 className="text-3xl font-bold text-center mb-12">
              Key Features
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <Card>
                <CardHeader className="flex flex-col items-center text-center">
                  <div className="p-4 bg-primary/10 rounded-full mb-4">
                    <ShieldCheck className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle>Criminal Activity Detection</CardTitle>
                </CardHeader>
                <CardContent className="text-center text-muted-foreground">
                  Our AI scans for patterns and keywords related to illegal activities, providing a detailed analysis.
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-col items-center text-center">
                  <div className="p-4 bg-primary/10 rounded-full mb-4">
                    <Search className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle>Threat & Harassment Flagging</CardTitle>
                </CardHeader>
                <CardContent className="text-center text-muted-foreground">
                  Automatically identifies messages containing threats, harassment, and abusive language.
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-col items-center text-center">
                  <div className="p-4 bg-primary/10 rounded-full mb-4">
                    <FileText className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle>Comprehensive Forensic Reports</CardTitle>
                </CardHeader>
                <CardContent className="text-center text-muted-foreground">
                  Generate and print detailed reports of flagged messages for evidence and review.
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="py-20 md:py-24">
          <div className="container mx-auto px-4 md:px-6">
            <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
            <div className="max-w-3xl mx-auto grid md:grid-cols-3 gap-8 text-center">
              <div className="flex flex-col items-center">
                <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary text-primary-foreground font-bold text-2xl mb-4">
                  1
                </div>
                <h3 className="text-xl font-semibold mb-2">Upload Chat Log</h3>
                <p className="text-muted-foreground">
                  Export your WhatsApp chat as a .txt file and upload it securely.
                </p>
              </div>
              <div className="flex flex-col items-center">
                <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary text-primary-foreground font-bold text-2xl mb-4">
                  2
                </div>
                <h3 className="text-xl font-semibold mb-2">AI Analysis</h3>
                <p className="text-muted-foreground">
                  Our model analyzes the content for harmful and criminal content.
                </p>
              </div>
              <div className="flex flex-col items-center">
                <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary text-primary-foreground font-bold text-2xl mb-4">
                  3
                </div>
                <h3 className="text-xl font-semibold mb-2">Review Dashboard</h3>
                <p className="text-muted-foreground">
                  View the results, manage flagged messages, and generate reports.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="bg-secondary dark:bg-gray-900/20 py-6">
        <div className="container mx-auto px-4 md:px-6 text-center text-muted-foreground">
          <p>&copy; 2024 WhatsApp Forensic. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}