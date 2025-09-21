"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Input } from "@/components/ui/input"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { MessageSquare, Send, FileText, Shield, Download, Bot, User } from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"

interface ChatMessage {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
}

export default function InsightsPage() {
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: "1",
      role: "assistant",
      content:
        "Hello! I've analyzed your legal document. Feel free to ask me any questions about the content, clauses, or terms. I'm here to help you understand everything in plain English.",
      timestamp: new Date(),
    },
  ])
  const [inputMessage, setInputMessage] = useState("")
  const [isTyping, setIsTyping] = useState(false)

  // Mock document data
  const documentInfo = {
    name: "Service Agreement Contract.pdf",
    uploadDate: "2024-01-15",
    pages: 12,
    wordCount: 3420,
  }

  const executiveSummary = {
    title: "Executive Summary",
    content: `This is a comprehensive service agreement between a client and service provider. The contract establishes the terms for ongoing consulting services with a 12-month initial term and automatic renewal clauses.

Key highlights include:
• Monthly retainer fee of $5,000 with additional hourly rates for extra work
• 30-day termination notice required from either party
• Intellectual property rights remain with the service provider
• Standard liability limitations and indemnification clauses
• Confidentiality obligations for both parties

The agreement appears to be fairly balanced, though there are some clauses that favor the service provider that you should be aware of.`,
  }

  const clauseAnalysis = [
    {
      id: "payment-terms",
      title: "Payment Terms (Section 3)",
      summary: "Monthly retainer of $5,000 due within 15 days of invoice",
      explanation: `This section outlines the payment structure:

• Base retainer: $5,000 per month
• Additional work: $200 per hour
• Payment due within 15 days of invoice
• Late fees: 1.5% per month on overdue amounts
• All expenses must be pre-approved in writing

The payment terms are standard for professional services, though the late fee rate is slightly higher than typical (usually 1-1.25%).`,
      obligations: ["Pay monthly retainer within 15 days", "Pre-approve all expenses in writing"],
      risks: ["Late fees compound monthly", "No cap on additional hourly work"],
    },
    {
      id: "termination",
      title: "Termination Clause (Section 8)",
      summary: "Either party can terminate with 30-day written notice",
      explanation: `The termination provisions include:

• 30-day written notice required
• No termination fees or penalties
• Work completed through termination date must be paid
• Return of confidential materials within 10 days
• Survival of confidentiality and IP clauses

This is a reasonable termination clause that protects both parties while allowing flexibility.`,
      obligations: ["Provide 30-day written notice", "Return confidential materials within 10 days"],
      risks: ["Must pay for all work through termination date"],
    },
    {
      id: "intellectual-property",
      title: "Intellectual Property (Section 5)",
      summary: "Service provider retains all IP rights to work product",
      explanation: `The IP clause states:

• All work product remains property of service provider
• Client receives non-exclusive license to use deliverables
• Pre-existing IP of both parties remains unchanged
• Client cannot modify or create derivative works
• License terminates if contract ends

This heavily favors the service provider and may limit your ability to build upon the work.`,
      obligations: ["Respect service provider's IP rights", "Cannot modify deliverables"],
      risks: ["Limited rights to work you're paying for", "License ends with contract termination"],
    },
    {
      id: "liability",
      title: "Limitation of Liability (Section 9)",
      summary: "Service provider's liability limited to fees paid in prior 12 months",
      explanation: `The liability limitation includes:

• Total liability capped at fees paid in previous 12 months
• No liability for indirect, consequential, or punitive damages
• Exceptions for gross negligence and willful misconduct
• Client must notify of claims within 6 months
• Mutual indemnification for third-party claims

This is a standard limitation that protects the service provider while providing some recourse for major issues.`,
      obligations: ["Notify of claims within 6 months", "Indemnify for third-party claims"],
      risks: ["Limited recovery for damages", "Short notice period for claims"],
    },
  ]

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: "user",
      content: inputMessage,
      timestamp: new Date(),
    }

    setChatMessages((prev) => [...prev, userMessage])
    setInputMessage("")
    setIsTyping(true)

    // Simulate AI response
    setTimeout(() => {
      const responses = [
        "Based on the contract analysis, that's a great question. The payment terms in Section 3 specify that you have 15 days to pay invoices, with a 1.5% monthly late fee. This is slightly higher than the typical 1-1.25% rate, so it's important to pay on time.",
        "Looking at the intellectual property clause, the service provider retains ownership of all work product. You receive a non-exclusive license to use the deliverables, but you cannot modify them or create derivative works. This is something you might want to negotiate.",
        "The termination clause is fairly balanced. Either party can terminate with 30 days written notice, and there are no termination fees. However, you must pay for all work completed through the termination date.",
        "Regarding liability, the service provider's total liability is capped at the fees you paid in the previous 12 months. This is standard practice, but it means your recovery for damages would be limited to that amount.",
      ]

      const assistantMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: responses[Math.floor(Math.random() * responses.length)],
        timestamp: new Date(),
      }

      setChatMessages((prev) => [...prev, assistantMessage])
      setIsTyping(false)
    }, 2000)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-1 py-8 px-4">
        <div className="container mx-auto max-w-7xl">
          {/* Header */}
          <div className="mb-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold mb-2">Document Insights</h1>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <FileText className="h-4 w-4" />
                    {documentInfo.name}
                  </span>
                  <span>{documentInfo.pages} pages</span>
                  <span>{documentInfo.wordCount.toLocaleString()} words</span>
                  <span>Uploaded {new Date(documentInfo.uploadDate).toLocaleDateString()}</span>
                </div>
              </div>
              <div className="flex gap-3">
                <Button asChild variant="outline">
                  <Link href="/risk-analysis">
                    <Shield className="mr-2 h-4 w-4" />
                    Check Risks
                  </Link>
                </Button>
                <Button variant="outline">
                  <Download className="mr-2 h-4 w-4" />
                  Export PDF
                </Button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Executive Summary */}
              <Card>
                <CardHeader>
                  <CardTitle>{executiveSummary.title}</CardTitle>
                  <CardDescription>AI-generated plain English summary of your document</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="prose prose-sm max-w-none">
                    {executiveSummary.content.split("\n").map((paragraph, index) => (
                      <p key={index} className="mb-4 last:mb-0">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Clause-by-Clause Analysis */}
              <Card>
                <CardHeader>
                  <CardTitle>Clause-by-Clause Analysis</CardTitle>
                  <CardDescription>Detailed breakdown of each section with obligations and risks</CardDescription>
                </CardHeader>
                <CardContent>
                  <Accordion type="single" collapsible className="w-full">
                    {clauseAnalysis.map((clause) => (
                      <AccordionItem key={clause.id} value={clause.id}>
                        <AccordionTrigger className="text-left">
                          <div>
                            <div className="font-semibold">{clause.title}</div>
                            <div className="text-sm text-muted-foreground mt-1">{clause.summary}</div>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="space-y-4">
                          <div className="prose prose-sm max-w-none">
                            {clause.explanation.split("\n").map((paragraph, index) => (
                              <p key={index} className="mb-3 last:mb-0">
                                {paragraph}
                              </p>
                            ))}
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                              <h4 className="font-semibold text-blue-900 mb-2">Your Obligations</h4>
                              <ul className="space-y-1 text-sm text-blue-800">
                                {clause.obligations.map((obligation, index) => (
                                  <li key={index} className="flex items-start gap-2">
                                    <span className="text-blue-500 mt-1">•</span>
                                    {obligation}
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="p-4 bg-amber-50 rounded-lg border border-amber-200">
                              <h4 className="font-semibold text-amber-900 mb-2">Potential Risks</h4>
                              <ul className="space-y-1 text-sm text-amber-800">
                                {clause.risks.map((risk, index) => (
                                  <li key={index} className="flex items-start gap-2">
                                    <span className="text-amber-500 mt-1">•</span>
                                    {risk}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </CardContent>
              </Card>
            </div>

            {/* AI Chat Sidebar */}
            <div className="lg:col-span-1">
              <Card className="h-[600px] flex flex-col">
                <CardHeader className="flex-shrink-0">
                  <CardTitle className="flex items-center gap-2">
                    <MessageSquare className="h-5 w-5 text-accent" />
                    Ask AI Anything
                  </CardTitle>
                  <CardDescription>Get instant answers about your document</CardDescription>
                </CardHeader>

                <CardContent className="flex-1 flex flex-col p-0">
                  {/* Chat Messages */}
                  <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {chatMessages.map((message) => (
                      <div
                        key={message.id}
                        className={cn("flex gap-3", message.role === "user" ? "justify-end" : "justify-start")}
                      >
                        <div
                          className={cn(
                            "flex gap-3 max-w-[85%]",
                            message.role === "user" ? "flex-row-reverse" : "flex-row",
                          )}
                        >
                          <div
                            className={cn(
                              "w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0",
                              message.role === "user"
                                ? "bg-primary text-primary-foreground"
                                : "bg-accent text-accent-foreground",
                            )}
                          >
                            {message.role === "user" ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                          </div>
                          <div
                            className={cn(
                              "rounded-lg p-3 text-sm",
                              message.role === "user"
                                ? "bg-primary text-primary-foreground"
                                : "bg-muted text-muted-foreground",
                            )}
                          >
                            {message.content}
                          </div>
                        </div>
                      </div>
                    ))}

                    {isTyping && (
                      <div className="flex gap-3 justify-start">
                        <div className="w-8 h-8 rounded-full bg-accent text-accent-foreground flex items-center justify-center flex-shrink-0">
                          <Bot className="h-4 w-4" />
                        </div>
                        <div className="bg-muted rounded-lg p-3 text-sm">
                          <div className="flex gap-1">
                            <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" />
                            <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce [animation-delay:0.1s]" />
                            <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce [animation-delay:0.2s]" />
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Chat Input */}
                  <div className="border-t p-4">
                    <div className="flex gap-2">
                      <Input
                        placeholder="Ask about payment terms, risks, obligations..."
                        value={inputMessage}
                        onChange={(e) => setInputMessage(e.target.value)}
                        onKeyPress={handleKeyPress}
                        className="flex-1"
                      />
                      <Button onClick={handleSendMessage} size="sm" disabled={!inputMessage.trim() || isTyping}>
                        <Send className="h-4 w-4" />
                      </Button>
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">Press Enter to send, Shift+Enter for new line</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
