'use client';

import { SignUp } from '@clerk/nextjs';
import { FileText, Sparkles } from 'lucide-react';

export default function SignUpPage() {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center p-4">
      <div className="w-full max-w-6xl grid md:grid-cols-2 gap-8 items-center">
        {/* Left side - Branding */}
        <div className="hidden md:flex flex-col items-start justify-center space-y-6 px-8">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-3 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl shadow-lg">
              <FileText className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                PDF RAG Chat
              </h1>
              <p className="text-sm text-muted-foreground">AI-Powered Document Assistant</p>
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <div className="mt-1 p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                <Sparkles className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-1">Smart Document Search</h3>
                <p className="text-sm text-muted-foreground">
                  Ask questions about your PDFs and get instant, accurate answers powered by AI.
                </p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <div className="mt-1 p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                <FileText className="w-5 h-5 text-purple-600 dark:text-purple-400" />
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-1">Easy File Upload</h3>
                <p className="text-sm text-muted-foreground">
                  Simply upload your PDF files and start chatting with your documents in seconds.
                </p>
              </div>
            </div>
          </div>
          
          <div className="pt-4 border-t border-border w-full">
            <p className="text-sm text-muted-foreground italic">
              &quot;Transform your documents into an interactive knowledge base&quot;
            </p>
          </div>
        </div>
        
        {/* Right side - Sign Up Form */}
        <div className="flex flex-col items-center justify-center w-full">
          <div className="w-full max-w-md">
            <div className="md:hidden mb-8 text-center">
              <div className="flex items-center justify-center space-x-3 mb-4">
                <div className="p-3 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl shadow-lg">
                  <FileText className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    PDF RAG Chat
                  </h1>
                </div>
              </div>
            </div>
            
            <div className="bg-card border border-border rounded-2xl shadow-xl p-8 backdrop-blur-sm">
              <div className="mb-6 text-center">
                <h2 className="text-2xl font-bold mb-2">Get Started</h2>
                <p className="text-sm text-muted-foreground">
                  Create your account to start chatting with your documents
                </p>
              </div>
              
              <div className="flex justify-center">
                <SignUp 
                  routing="hash"
                  appearance={{
                    elements: {
                      rootBox: "w-full",
                      card: "shadow-none border-none bg-transparent",
                      headerTitle: "hidden",
                      headerSubtitle: "hidden",
                      socialButtonsBlockButton: "border-border hover:bg-accent transition-colors",
                      formButtonPrimary: "bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white transition-all shadow-md hover:shadow-lg",
                      formFieldInput: "border-border focus:border-ring focus:ring-ring/50",
                      footerActionLink: "text-primary hover:text-primary/80 transition-colors",
                    },
                  }}
                />
              </div>
            </div>
            
            <p className="mt-6 text-center text-xs text-muted-foreground">
              By signing up, you agree to our Terms of Service and Privacy Policy
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
