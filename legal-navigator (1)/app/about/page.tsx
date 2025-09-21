import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Scale, Shield, Users, Zap, FileText, AlertTriangle, ArrowRight } from "lucide-react"
import Link from "next/link"

export default function AboutPage() {
  const features = [
    {
      icon: FileText,
      title: "Plain English Summaries",
      description: "Transform complex legal jargon into clear, understandable language that anyone can comprehend.",
    },
    {
      icon: Shield,
      title: "Risk Detection",
      description: "Automatically identify potentially problematic clauses, hidden fees, and one-sided terms.",
    },
    {
      icon: Zap,
      title: "Instant Analysis",
      description: "Get comprehensive document insights in minutes, not hours or days.",
    },
    {
      icon: Users,
      title: "AI Chat Assistant",
      description: "Ask questions about your document and receive instant, accurate answers.",
    },
  ]

  const values = [
    {
      title: "Accessibility",
      description:
        "Legal knowledge shouldn't be limited to lawyers. We make legal documents understandable for everyone.",
    },
    {
      title: "Transparency",
      description: "We believe in clear, honest communication about what our AI can and cannot do.",
    },
    {
      title: "Privacy",
      description: "Your documents are processed securely and privately. We never share your information.",
    },
    {
      title: "Empowerment",
      description: "We give you the tools and knowledge to make informed decisions about your legal documents.",
    },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-20 px-4 bg-gradient-to-b from-background to-muted/20">
          <div className="container mx-auto text-center max-w-4xl">
            <div className="flex items-center justify-center gap-3 mb-6">
              <Scale className="h-12 w-12 text-accent" />
              <h1 className="text-4xl md:text-5xl font-bold">About Legal Navigator</h1>
            </div>
            <p className="text-xl text-muted-foreground text-balance mb-8 max-w-3xl mx-auto">
              We're on a mission to democratize legal understanding by making complex legal documents accessible to
              everyone through the power of artificial intelligence.
            </p>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-20 px-4">
          <div className="container mx-auto max-w-6xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-6">Making Law Accessible to Everyone</h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    Legal documents are everywhere in our daily lives - from employment contracts and rental agreements
                    to terms of service and privacy policies. Yet most people struggle to understand what they're
                    signing, often because legal language is complex, dense, and filled with jargon.
                  </p>
                  <p>
                    Legal Document Navigator was created to bridge this gap. Using advanced artificial intelligence, we
                    translate legal complexity into plain English, helping you understand your rights, obligations, and
                    potential risks before you sign.
                  </p>
                  <p>
                    Our platform doesn't replace legal advice, but it empowers you with knowledge. Whether you're a
                    small business owner reviewing a contract, a tenant understanding a lease, or anyone dealing with
                    legal documents, we're here to help you make informed decisions.
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-6">
                {features.map((feature, index) => {
                  const Icon = feature.icon
                  return (
                    <Card key={index} className="border-2 hover:border-accent/50 transition-colors">
                      <CardContent className="p-6">
                        <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                          <Icon className="h-6 w-6 text-accent" />
                        </div>
                        <h3 className="font-semibold mb-2">{feature.title}</h3>
                        <p className="text-sm text-muted-foreground">{feature.description}</p>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-20 px-4 bg-muted/20">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold mb-4">Our Values</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                The principles that guide everything we do at Legal Document Navigator.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {values.map((value, index) => (
                <Card key={index} className="border-2">
                  <CardHeader>
                    <CardTitle className="text-xl">{value.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Technology Section */}
        <section className="py-20 px-4">
          <div className="container mx-auto max-w-4xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Powered by Advanced AI</h2>
              <p className="text-xl text-muted-foreground">
                Our technology combines cutting-edge AI with legal expertise to deliver accurate, reliable analysis.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="text-center border-2">
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Zap className="h-8 w-8 text-accent" />
                  </div>
                  <h3 className="font-semibold mb-2">Natural Language Processing</h3>
                  <p className="text-sm text-muted-foreground">
                    Advanced NLP models trained on thousands of legal documents to understand context and meaning.
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center border-2">
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Shield className="h-8 w-8 text-accent" />
                  </div>
                  <h3 className="font-semibold mb-2">Risk Assessment</h3>
                  <p className="text-sm text-muted-foreground">
                    Machine learning algorithms that identify patterns and flag potentially problematic clauses.
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center border-2">
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="h-8 w-8 text-accent" />
                  </div>
                  <h3 className="font-semibold mb-2">Conversational AI</h3>
                  <p className="text-sm text-muted-foreground">
                    Interactive chat system that can answer specific questions about your document content.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Disclaimer Section */}
        <section className="py-20 px-4 bg-muted/20">
          <div className="container mx-auto max-w-4xl">
            <Card className="border-2 border-amber-200 bg-amber-50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-amber-800">
                  <AlertTriangle className="h-5 w-5" />
                  Important Legal Disclaimer
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-amber-800">
                <p className="font-medium">This is not legal advice.</p>
                <div className="space-y-3 text-sm">
                  <p>
                    Legal Document Navigator provides general information and analysis tools to help you understand
                    legal documents. Our AI-powered analysis is designed to supplement, not replace, professional legal
                    advice.
                  </p>
                  <p>
                    While we strive for accuracy, our analysis may not capture all nuances of your specific situation or
                    jurisdiction's laws. Legal documents can be complex, and their interpretation may depend on factors
                    our AI cannot assess.
                  </p>
                  <p>
                    <strong>
                      For serious legal matters, important contracts, or when significant money or rights are at stake,
                      we strongly recommend consulting with a qualified attorney
                    </strong>{" "}
                    who can provide personalized legal advice based on your specific circumstances and local laws.
                  </p>
                  <p>
                    By using Legal Document Navigator, you acknowledge that you understand these limitations and that
                    you will not rely solely on our analysis for important legal decisions.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4">
          <div className="container mx-auto text-center max-w-3xl">
            <h2 className="text-3xl font-bold mb-6">Ready to Understand Your Legal Documents?</h2>
            <p className="text-xl text-muted-foreground mb-8">
              Join thousands of users who have simplified their legal document review process with AI.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="text-lg px-8">
                <Link href="/upload">
                  Get Started Now
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="text-lg px-8 bg-transparent">
                <Link href="/faq">View FAQ</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
