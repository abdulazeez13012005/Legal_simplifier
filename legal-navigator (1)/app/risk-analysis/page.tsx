"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { AlertTriangle, Shield, Download, FileText, Scale, Eye, HelpCircle, CheckCircle } from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"

interface RiskItem {
  id: string
  title: string
  severity: "low" | "medium" | "high"
  category: string
  description: string
  location: string
  impact: string
  recommendation: string
  questions: string[]
}

export default function RiskAnalysisPage() {
  const documentInfo = {
    name: "Service Agreement Contract.pdf",
    uploadDate: "2024-01-15",
    riskScore: 6.2,
    totalRisks: 8,
  }

  const riskSummary = {
    high: 2,
    medium: 3,
    low: 3,
  }

  const detectedRisks: RiskItem[] = [
    {
      id: "ip-ownership",
      title: "Unfavorable Intellectual Property Terms",
      severity: "high",
      category: "Intellectual Property",
      description:
        "The service provider retains full ownership of all work product, giving you only a non-exclusive license that terminates with the contract.",
      location: "Section 5 - Intellectual Property Rights",
      impact:
        "You may lose access to work you paid for if the contract ends. You cannot modify or build upon the deliverables.",
      recommendation:
        "Negotiate for shared IP rights or at least a perpetual license to use the work product. Consider adding provisions for derivative works.",
      questions: [
        "Can I get a perpetual license that survives contract termination?",
        "What happens to customizations made specifically for my business?",
        "Can I create derivative works based on the deliverables?",
      ],
    },
    {
      id: "liability-cap",
      title: "Limited Liability Protection",
      severity: "high",
      category: "Liability",
      description:
        "The service provider's total liability is capped at the amount paid in the previous 12 months, with no coverage for indirect damages.",
      location: "Section 9 - Limitation of Liability",
      impact:
        "If the service provider causes significant damage to your business, your recovery may be severely limited.",
      recommendation:
        "Negotiate higher liability caps or carve-outs for gross negligence. Consider requiring professional liability insurance.",
      questions: [
        "What if the damages exceed the liability cap?",
        "Are there exceptions for willful misconduct?",
        "Does the provider carry professional liability insurance?",
      ],
    },
    {
      id: "auto-renewal",
      title: "Automatic Renewal Clause",
      severity: "medium",
      category: "Contract Terms",
      description:
        "The contract automatically renews for additional 12-month terms unless terminated with 60-day notice.",
      location: "Section 2 - Term and Renewal",
      impact: "You could be locked into the contract longer than intended if you forget to provide notice.",
      recommendation:
        "Set calendar reminders for renewal dates. Consider negotiating shorter renewal terms or requiring mutual consent for renewal.",
      questions: [
        "Can I negotiate shorter renewal periods?",
        "What happens if I miss the 60-day notice deadline?",
        "Can renewal terms be modified?",
      ],
    },
    {
      id: "late-fees",
      title: "High Late Payment Penalties",
      severity: "medium",
      category: "Financial",
      description: "Late fees of 1.5% per month (18% annually) are higher than typical market rates.",
      location: "Section 3 - Payment Terms",
      impact: "Compounding late fees could significantly increase your costs if payments are delayed.",
      recommendation:
        "Negotiate lower late fees (typically 1-1.25% monthly) and request grace periods for first-time late payments.",
      questions: [
        "Can I get a grace period for late payments?",
        "Are there caps on total late fees?",
        "What constitutes a valid reason for payment delay?",
      ],
    },
    {
      id: "scope-creep",
      title: "Unlimited Additional Work",
      severity: "medium",
      category: "Scope",
      description:
        "Additional work beyond the base scope can be added at $200/hour with no caps or approval thresholds.",
      location: "Section 4 - Scope of Services",
      impact: "Costs could escalate significantly without proper controls on additional work.",
      recommendation:
        "Negotiate monthly caps on additional work or require written approval for work exceeding certain thresholds.",
      questions: [
        "Can I set monthly limits on additional work?",
        "What approval process exists for extra work?",
        "How are disputes about scope changes resolved?",
      ],
    },
    {
      id: "confidentiality-imbalance",
      title: "One-Sided Confidentiality Terms",
      severity: "low",
      category: "Confidentiality",
      description: "Confidentiality obligations appear to be more restrictive for you than for the service provider.",
      location: "Section 6 - Confidentiality",
      impact: "You may be more restricted in discussing the project or using learned information.",
      recommendation: "Ensure confidentiality terms are mutual and balanced for both parties.",
      questions: [
        "Are confidentiality terms mutual?",
        "What information can I share with my team?",
        "How long do confidentiality obligations last?",
      ],
    },
    {
      id: "force-majeure",
      title: "Broad Force Majeure Clause",
      severity: "low",
      category: "Performance",
      description:
        "The force majeure clause includes broad language that could excuse performance for minor disruptions.",
      location: "Section 10 - Force Majeure",
      impact: "Service provider may be excused from performance more easily than necessary.",
      recommendation: "Narrow the force majeure definition to truly unforeseeable events beyond reasonable control.",
      questions: [
        "What events qualify as force majeure?",
        "How long can performance be suspended?",
        "What notice is required for force majeure claims?",
      ],
    },
    {
      id: "dispute-resolution",
      title: "Mandatory Arbitration Requirement",
      severity: "low",
      category: "Dispute Resolution",
      description: "All disputes must be resolved through binding arbitration, limiting your legal options.",
      location: "Section 11 - Dispute Resolution",
      impact: "You cannot pursue disputes in court and may have limited discovery rights.",
      recommendation:
        "Consider negotiating for mediation before arbitration or carve-outs for certain types of disputes.",
      questions: [
        "Can certain disputes be excluded from arbitration?",
        "Who pays for arbitration costs?",
        "Can I still seek injunctive relief in court?",
      ],
    },
  ]

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high":
        return "bg-red-100 text-red-800 border-red-200"
      case "medium":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "low":
        return "bg-blue-100 text-blue-800 border-blue-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case "high":
        return <AlertTriangle className="h-4 w-4" />
      case "medium":
        return <Eye className="h-4 w-4" />
      case "low":
        return <CheckCircle className="h-4 w-4" />
      default:
        return <HelpCircle className="h-4 w-4" />
    }
  }

  const getRiskScoreColor = (score: number) => {
    if (score >= 7) return "text-red-600"
    if (score >= 5) return "text-yellow-600"
    return "text-green-600"
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-1 py-8 px-4">
        <div className="container mx-auto max-w-6xl">
          {/* Header */}
          <div className="mb-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold mb-2">Risk Analysis</h1>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <FileText className="h-4 w-4" />
                    {documentInfo.name}
                  </span>
                  <span>Uploaded {new Date(documentInfo.uploadDate).toLocaleDateString()}</span>
                </div>
              </div>
              <div className="flex gap-3">
                <Button asChild variant="outline">
                  <Link href="/insights">
                    <FileText className="mr-2 h-4 w-4" />
                    View Insights
                  </Link>
                </Button>
                <Button variant="outline">
                  <Download className="mr-2 h-4 w-4" />
                  Export Report
                </Button>
              </div>
            </div>
          </div>

          {/* Risk Summary */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card className="border-2">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Risk Score</p>
                    <p className={cn("text-3xl font-bold", getRiskScoreColor(documentInfo.riskScore))}>
                      {documentInfo.riskScore}/10
                    </p>
                  </div>
                  <Shield className="h-8 w-8 text-muted-foreground" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-red-200 bg-red-50">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-red-700">High Risk</p>
                    <p className="text-3xl font-bold text-red-800">{riskSummary.high}</p>
                  </div>
                  <AlertTriangle className="h-8 w-8 text-red-600" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-yellow-200 bg-yellow-50">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-yellow-700">Medium Risk</p>
                    <p className="text-3xl font-bold text-yellow-800">{riskSummary.medium}</p>
                  </div>
                  <Eye className="h-8 w-8 text-yellow-600" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-blue-200 bg-blue-50">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-blue-700">Low Risk</p>
                    <p className="text-3xl font-bold text-blue-800">{riskSummary.low}</p>
                  </div>
                  <CheckCircle className="h-8 w-8 text-blue-600" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Risk Analysis */}
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Detected Risks</h2>
              <p className="text-sm text-muted-foreground">{detectedRisks.length} risks identified</p>
            </div>

            {detectedRisks.map((risk) => (
              <Card key={risk.id} className="border-2">
                <CardHeader>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <Badge className={cn("border", getSeverityColor(risk.severity))}>
                          {getSeverityIcon(risk.severity)}
                          <span className="ml-1 capitalize">{risk.severity} Risk</span>
                        </Badge>
                        <Badge variant="outline">{risk.category}</Badge>
                      </div>
                      <CardTitle className="text-xl">{risk.title}</CardTitle>
                      <CardDescription className="text-base mt-2">{risk.description}</CardDescription>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-semibold text-sm text-muted-foreground mb-2 flex items-center gap-2">
                          <Scale className="h-4 w-4" />
                          LOCATION
                        </h4>
                        <p className="text-sm">{risk.location}</p>
                      </div>

                      <div>
                        <h4 className="font-semibold text-sm text-muted-foreground mb-2 flex items-center gap-2">
                          <AlertTriangle className="h-4 w-4" />
                          POTENTIAL IMPACT
                        </h4>
                        <p className="text-sm">{risk.impact}</p>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <h4 className="font-semibold text-sm text-muted-foreground mb-2 flex items-center gap-2">
                          <CheckCircle className="h-4 w-4" />
                          RECOMMENDATION
                        </h4>
                        <p className="text-sm">{risk.recommendation}</p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-sm text-muted-foreground mb-3 flex items-center gap-2">
                      <HelpCircle className="h-4 w-4" />
                      QUESTIONS TO ASK BEFORE SIGNING
                    </h4>
                    <ul className="space-y-2">
                      {risk.questions.map((question, index) => (
                        <li key={index} className="flex items-start gap-2 text-sm">
                          <span className="text-accent mt-1">•</span>
                          <span>{question}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Action Items */}
          <Card className="mt-8 border-2 border-accent/20 bg-accent/5">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-accent" />
                Next Steps
              </CardTitle>
              <CardDescription>Recommended actions to address the identified risks</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-3">High Priority Actions</h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-red-500 mt-1">•</span>
                      <span>Negotiate intellectual property rights and licensing terms</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-500 mt-1">•</span>
                      <span>Review and increase liability caps or add insurance requirements</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-yellow-500 mt-1">•</span>
                      <span>Set calendar reminders for contract renewal deadlines</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold mb-3">Consider Discussing</h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-yellow-500 mt-1">•</span>
                      <span>Reduce late payment fees to market standards</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-yellow-500 mt-1">•</span>
                      <span>Add caps or approval processes for additional work</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-500 mt-1">•</span>
                      <span>Ensure confidentiality terms are mutual and balanced</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t">
                <p className="text-sm text-muted-foreground">
                  <strong>Important:</strong> This analysis is for informational purposes only and does not constitute
                  legal advice. For complex negotiations or high-value contracts, consider consulting with a qualified
                  attorney.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  )
}
