import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { HelpCircle, Scale, Shield, FileText, MessageSquare } from "lucide-react"

export default function FAQPage() {
  const faqCategories = [
    {
      title: "General Questions",
      icon: HelpCircle,
      questions: [
        {
          question: "What is Legal Document Navigator?",
          answer:
            "Legal Document Navigator is an AI-powered platform that simplifies legal documents by providing plain-English summaries, identifying potential risks, and offering clause-by-clause explanations. Our goal is to make legal documents accessible to everyone, regardless of their legal background.",
        },
        {
          question: "How accurate is the AI analysis?",
          answer:
            "Our AI is trained on thousands of legal documents and uses advanced natural language processing. While highly accurate for general analysis, it's designed to supplement, not replace, professional legal advice. For critical decisions or complex contracts, we recommend consulting with a qualified attorney.",
        },
        {
          question: "What types of documents can I upload?",
          answer:
            "We currently support PDF, DOCX, and TXT files up to 10MB in size. Our AI works best with contracts, agreements, terms of service, privacy policies, leases, employment agreements, and other standard legal documents written in English.",
        },
        {
          question: "How long does the analysis take?",
          answer:
            "Most documents are processed within 2-5 minutes, depending on length and complexity. You'll see a progress bar during processing, and we'll automatically redirect you to the insights page when complete.",
        },
      ],
    },
    {
      title: "Legal Terms Explained",
      icon: Scale,
      questions: [
        {
          question: "What does 'indemnity' mean?",
          answer:
            "Indemnity is a legal obligation where one party agrees to compensate another for losses or damages. In contracts, an indemnity clause typically requires one party to cover legal costs, damages, or liabilities that arise from specific situations or breaches of the agreement.",
        },
        {
          question: "What is arbitration?",
          answer:
            "Arbitration is a method of resolving disputes outside of court. Instead of going to trial, both parties present their case to a neutral arbitrator who makes a binding decision. It's often faster and less expensive than litigation, but you typically give up your right to a jury trial and appeals are limited.",
        },
        {
          question: "What are 'liquidated damages'?",
          answer:
            "Liquidated damages are a predetermined amount of money that must be paid if a contract is breached. These clauses specify the exact compensation amount in advance, rather than leaving it to be determined by a court later. They're only enforceable if the amount is reasonable and damages would be difficult to calculate.",
        },
        {
          question: "What does 'force majeure' mean?",
          answer:
            "Force majeure refers to unforeseeable circumstances that prevent a party from fulfilling a contract. Common examples include natural disasters, wars, or government actions. A force majeure clause typically excuses non-performance when these extraordinary events occur, but the specific events must usually be listed in the contract.",
        },
        {
          question: "What is a 'non-compete clause'?",
          answer:
            "A non-compete clause restricts one party (usually an employee or contractor) from competing with the other party for a specified period and geographic area after the relationship ends. These clauses must be reasonable in scope, duration, and geography to be enforceable.",
        },
        {
          question: "What does 'severability' mean?",
          answer:
            "A severability clause ensures that if one part of a contract is found to be invalid or unenforceable, the rest of the contract remains in effect. Without this clause, an invalid provision could potentially void the entire agreement.",
        },
      ],
    },
    {
      title: "Privacy & Security",
      icon: Shield,
      questions: [
        {
          question: "How is my document data protected?",
          answer:
            "We use enterprise-grade encryption for all document uploads and processing. Your documents are processed in secure, isolated environments and are not permanently stored on our servers. We never share your documents or analysis results with third parties.",
        },
        {
          question: "Do you store my documents permanently?",
          answer:
            "No, we do not permanently store your documents. Files are temporarily held during processing and analysis, then automatically deleted. Your analysis results and summaries are saved to your session for easy access, but the original documents are removed for your privacy and security.",
        },
        {
          question: "Can I delete my analysis results?",
          answer:
            "Yes, you can delete your analysis results at any time from your dashboard. Once deleted, all associated data including summaries, risk analysis, and chat history will be permanently removed from our systems.",
        },
        {
          question: "Who has access to my documents?",
          answer:
            "Only you have access to your documents and analysis results. Our AI processing is automated and doesn't involve human review. Our technical staff cannot access your document content, and we have strict access controls and monitoring in place.",
        },
      ],
    },
    {
      title: "Features & Usage",
      icon: FileText,
      questions: [
        {
          question: "How does the AI chat feature work?",
          answer:
            "The AI chat allows you to ask specific questions about your document. It has been trained on your document's content and can provide instant answers about clauses, terms, obligations, and risks. You can ask questions like 'What are my payment obligations?' or 'What happens if I terminate early?'",
        },
        {
          question: "Can I export my analysis results?",
          answer:
            "Yes, you can export comprehensive PDF reports that include the executive summary, clause-by-clause analysis, risk assessment, and recommendations. These reports are perfect for sharing with colleagues, advisors, or attorneys.",
        },
        {
          question: "What makes a clause 'risky'?",
          answer:
            "Our AI identifies clauses as risky based on factors like one-sided terms, unusual penalties, broad liability waivers, restrictive obligations, or terms that significantly favor one party. Risk levels (high, medium, low) are determined by potential impact and how far the terms deviate from standard practices.",
        },
        {
          question: "Can I analyze multiple documents?",
          answer:
            "Yes, you can upload and analyze multiple documents. Each document gets its own analysis, and you can access all your previous analyses from your dashboard. This is helpful for comparing different contracts or tracking changes over time.",
        },
      ],
    },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-1 py-12 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">Frequently Asked Questions</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Find answers to common questions about Legal Document Navigator and legal terms.
            </p>
          </div>

          <div className="space-y-8">
            {faqCategories.map((category, categoryIndex) => {
              const Icon = category.icon
              return (
                <Card key={categoryIndex} className="border-2">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                        <Icon className="h-5 w-5 text-accent" />
                      </div>
                      {category.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Accordion type="single" collapsible className="w-full">
                      {category.questions.map((faq, faqIndex) => (
                        <AccordionItem key={faqIndex} value={`${categoryIndex}-${faqIndex}`}>
                          <AccordionTrigger className="text-left">{faq.question}</AccordionTrigger>
                          <AccordionContent className="text-muted-foreground leading-relaxed">
                            {faq.answer}
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Contact Section */}
          <Card className="mt-12 border-2 border-accent/20 bg-accent/5">
            <CardHeader className="text-center">
              <CardTitle className="flex items-center justify-center gap-2">
                <MessageSquare className="h-5 w-5 text-accent" />
                Still Have Questions?
              </CardTitle>
              <CardDescription>
                Can't find what you're looking for? We're here to help you understand your legal documents.
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-sm text-muted-foreground mb-4">
                For additional support or specific questions about your documents, please remember that this tool
                provides general information only and is not a substitute for professional legal advice.
              </p>
              <p className="text-sm font-medium">
                For serious legal matters, we recommend consulting with a qualified attorney in your jurisdiction.
              </p>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  )
}
