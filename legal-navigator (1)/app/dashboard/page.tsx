"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import {
  FileText,
  Shield,
  Download,
  Eye,
  Trash2,
  Upload,
  Calendar,
  AlertTriangle,
  CheckCircle,
  MoreHorizontal,
} from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"

interface DocumentAnalysis {
  id: string
  name: string
  uploadDate: string
  fileSize: string
  fileType: string
  riskScore: number
  totalRisks: number
  highRisks: number
  mediumRisks: number
  lowRisks: number
  status: "completed" | "processing" | "failed"
  lastViewed?: string
}

export default function DashboardPage() {
  const [documents] = useState<DocumentAnalysis[]>([
    {
      id: "1",
      name: "Service Agreement Contract.pdf",
      uploadDate: "2024-01-15",
      fileSize: "2.4 MB",
      fileType: "PDF",
      riskScore: 6.2,
      totalRisks: 8,
      highRisks: 2,
      mediumRisks: 3,
      lowRisks: 3,
      status: "completed",
      lastViewed: "2024-01-15",
    },
    {
      id: "2",
      name: "Employment Agreement.docx",
      uploadDate: "2024-01-12",
      fileSize: "1.8 MB",
      fileType: "DOCX",
      riskScore: 4.1,
      totalRisks: 5,
      highRisks: 0,
      mediumRisks: 2,
      lowRisks: 3,
      status: "completed",
      lastViewed: "2024-01-13",
    },
    {
      id: "3",
      name: "Rental Lease Agreement.pdf",
      uploadDate: "2024-01-10",
      fileSize: "3.1 MB",
      fileType: "PDF",
      riskScore: 7.8,
      totalRisks: 12,
      highRisks: 4,
      mediumRisks: 5,
      lowRisks: 3,
      status: "completed",
      lastViewed: "2024-01-11",
    },
    {
      id: "4",
      name: "Software License Agreement.txt",
      uploadDate: "2024-01-08",
      fileSize: "156 KB",
      fileType: "TXT",
      riskScore: 3.2,
      totalRisks: 3,
      highRisks: 0,
      mediumRisks: 1,
      lowRisks: 2,
      status: "completed",
      lastViewed: "2024-01-09",
    },
    {
      id: "5",
      name: "Partnership Agreement.pdf",
      uploadDate: "2024-01-05",
      fileSize: "4.2 MB",
      fileType: "PDF",
      riskScore: 0,
      totalRisks: 0,
      highRisks: 0,
      mediumRisks: 0,
      lowRisks: 0,
      status: "processing",
    },
  ])

  const getRiskScoreColor = (score: number) => {
    if (score >= 7) return "text-red-600"
    if (score >= 5) return "text-yellow-600"
    return "text-green-600"
  }

  const getRiskScoreBadge = (score: number) => {
    if (score >= 7) return "bg-red-100 text-red-800 border-red-200"
    if (score >= 5) return "bg-yellow-100 text-yellow-800 border-yellow-200"
    return "bg-green-100 text-green-800 border-green-200"
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800 border-green-200"
      case "processing":
        return "bg-blue-100 text-blue-800 border-blue-200"
      case "failed":
        return "bg-red-100 text-red-800 border-red-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getFileIcon = (type: string) => {
    switch (type.toLowerCase()) {
      case "pdf":
        return "📄"
      case "docx":
        return "📝"
      case "txt":
        return "📃"
      default:
        return "📄"
    }
  }

  const completedDocuments = documents.filter((doc) => doc.status === "completed")
  const totalRisks = completedDocuments.reduce((sum, doc) => sum + doc.totalRisks, 0)
  const avgRiskScore =
    completedDocuments.length > 0
      ? completedDocuments.reduce((sum, doc) => sum + doc.riskScore, 0) / completedDocuments.length
      : 0

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-1 py-8 px-4">
        <div className="container mx-auto max-w-7xl">
          {/* Header */}
          <div className="mb-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
                <p className="text-muted-foreground">Manage your analyzed documents and view insights</p>
              </div>
              <Button asChild>
                <Link href="/upload">
                  <Upload className="mr-2 h-4 w-4" />
                  Upload New Document
                </Link>
              </Button>
            </div>
          </div>

          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card className="border-2">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Total Documents</p>
                    <p className="text-3xl font-bold">{documents.length}</p>
                  </div>
                  <FileText className="h-8 w-8 text-muted-foreground" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-2">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Avg Risk Score</p>
                    <p className={cn("text-3xl font-bold", getRiskScoreColor(avgRiskScore))}>
                      {avgRiskScore.toFixed(1)}/10
                    </p>
                  </div>
                  <Shield className="h-8 w-8 text-muted-foreground" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-2">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Total Risks Found</p>
                    <p className="text-3xl font-bold text-amber-600">{totalRisks}</p>
                  </div>
                  <AlertTriangle className="h-8 w-8 text-muted-foreground" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-2">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Completed</p>
                    <p className="text-3xl font-bold text-green-600">{completedDocuments.length}</p>
                  </div>
                  <CheckCircle className="h-8 w-8 text-muted-foreground" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Documents List */}
          <Card className="border-2">
            <CardHeader>
              <CardTitle>Your Documents</CardTitle>
              <CardDescription>View and manage your analyzed legal documents</CardDescription>
            </CardHeader>
            <CardContent>
              {documents.length === 0 ? (
                <div className="text-center py-12">
                  <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No documents yet</h3>
                  <p className="text-muted-foreground mb-4">Upload your first legal document to get started</p>
                  <Button asChild>
                    <Link href="/upload">
                      <Upload className="mr-2 h-4 w-4" />
                      Upload Document
                    </Link>
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  {documents.map((doc) => (
                    <div
                      key={doc.id}
                      className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex items-center gap-4 flex-1">
                        <div className="text-2xl">{getFileIcon(doc.fileType)}</div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-3 mb-1">
                            <h3 className="font-semibold truncate">{doc.name}</h3>
                            <Badge className={cn("border text-xs", getStatusBadge(doc.status))}>
                              {doc.status === "completed" && <CheckCircle className="mr-1 h-3 w-3" />}
                              {doc.status === "processing" && <MoreHorizontal className="mr-1 h-3 w-3" />}
                              {doc.status === "failed" && <AlertTriangle className="mr-1 h-3 w-3" />}
                              {doc.status.charAt(0).toUpperCase() + doc.status.slice(1)}
                            </Badge>
                          </div>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              {new Date(doc.uploadDate).toLocaleDateString()}
                            </span>
                            <span>{doc.fileSize}</span>
                            <span>{doc.fileType}</span>
                            {doc.lastViewed && <span>Last viewed {new Date(doc.lastViewed).toLocaleDateString()}</span>}
                          </div>
                        </div>
                      </div>

                      {doc.status === "completed" && (
                        <div className="flex items-center gap-6">
                          <div className="text-center">
                            <Badge className={cn("border text-xs mb-1", getRiskScoreBadge(doc.riskScore))}>
                              Risk: {doc.riskScore}/10
                            </Badge>
                            <div className="flex gap-1 text-xs">
                              <span className="text-red-600">{doc.highRisks}H</span>
                              <span className="text-yellow-600">{doc.mediumRisks}M</span>
                              <span className="text-blue-600">{doc.lowRisks}L</span>
                            </div>
                          </div>

                          <div className="flex gap-2">
                            <Button asChild variant="outline" size="sm">
                              <Link href="/insights">
                                <Eye className="mr-1 h-3 w-3" />
                                View
                              </Link>
                            </Button>
                            <Button asChild variant="outline" size="sm">
                              <Link href="/risk-analysis">
                                <Shield className="mr-1 h-3 w-3" />
                                Risks
                              </Link>
                            </Button>
                            <Button variant="outline" size="sm">
                              <Download className="mr-1 h-3 w-3" />
                              Export
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              className="text-red-600 hover:text-red-700 bg-transparent"
                            >
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                      )}

                      {doc.status === "processing" && (
                        <div className="flex items-center gap-4">
                          <div className="text-sm text-muted-foreground">Processing...</div>
                          <div className="w-4 h-4 border-2 border-accent border-t-transparent rounded-full animate-spin" />
                        </div>
                      )}

                      {doc.status === "failed" && (
                        <div className="flex items-center gap-4">
                          <div className="text-sm text-red-600">Analysis failed</div>
                          <Button variant="outline" size="sm">
                            Retry
                          </Button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Recent Activity */}
          {documents.length > 0 && (
            <Card className="mt-8 border-2">
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>Your latest document analysis activity</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center gap-4 p-3 bg-muted/50 rounded-lg">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium">Analysis completed</p>
                      <p className="text-sm text-muted-foreground">
                        Service Agreement Contract.pdf - 8 risks identified
                      </p>
                    </div>
                    <div className="text-sm text-muted-foreground">2 hours ago</div>
                  </div>

                  <div className="flex items-center gap-4 p-3 bg-muted/50 rounded-lg">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                      <Upload className="h-4 w-4 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium">Document uploaded</p>
                      <p className="text-sm text-muted-foreground">Partnership Agreement.pdf - Processing started</p>
                    </div>
                    <div className="text-sm text-muted-foreground">1 day ago</div>
                  </div>

                  <div className="flex items-center gap-4 p-3 bg-muted/50 rounded-lg">
                    <div className="w-8 h-8 bg-amber-100 rounded-full flex items-center justify-center">
                      <Download className="h-4 w-4 text-amber-600" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium">Report exported</p>
                      <p className="text-sm text-muted-foreground">Employment Agreement.docx - PDF report downloaded</p>
                    </div>
                    <div className="text-sm text-muted-foreground">3 days ago</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}
