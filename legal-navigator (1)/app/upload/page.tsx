"use client"

import type React from "react"

import { useState, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Upload, FileText, CheckCircle, AlertCircle, Eye } from "lucide-react"
import { useRouter } from "next/navigation"
import { cn } from "@/lib/utils"

interface UploadedFile {
  name: string
  size: number
  type: string
  lastModified: number
}

export default function UploadPage() {
  const [dragActive, setDragActive] = useState(false)
  const [uploadedFile, setUploadedFile] = useState<UploadedFile | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const [processingProgress, setProcessingProgress] = useState(0)
  const [processingStep, setProcessingStep] = useState("")
  const router = useRouter()

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0])
    }
  }, [])

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0])
    }
  }

  const handleFile = (file: File) => {
    // Validate file type
    const allowedTypes = [
      "application/pdf",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "text/plain",
    ]
    if (!allowedTypes.includes(file.type)) {
      alert("Please upload a PDF, DOCX, or TXT file.")
      return
    }

    // Validate file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      alert("File size must be less than 10MB.")
      return
    }

    setUploadedFile({
      name: file.name,
      size: file.size,
      type: file.type,
      lastModified: file.lastModified,
    })
  }

  const startProcessing = async () => {
    if (!uploadedFile) return

    setIsProcessing(true)
    setProcessingProgress(0)

    // Simulate AI processing steps
    const steps = [
      { step: "Uploading document to secure storage...", progress: 20 },
      { step: "Extracting text content...", progress: 40 },
      { step: "Analyzing document structure...", progress: 60 },
      { step: "Generating AI summary...", progress: 80 },
      { step: "Identifying potential risks...", progress: 100 },
    ]

    for (const { step, progress } of steps) {
      setProcessingStep(step)
      setProcessingProgress(progress)
      await new Promise((resolve) => setTimeout(resolve, 1500))
    }

    // Redirect to insights page
    setTimeout(() => {
      router.push("/insights")
    }, 1000)
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes"
    const k = 1024
    const sizes = ["Bytes", "KB", "MB", "GB"]
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Number.parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
  }

  const getFileIcon = (type: string) => {
    if (type.includes("pdf")) return "📄"
    if (type.includes("word")) return "📝"
    if (type.includes("text")) return "📃"
    return "📄"
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-1 py-12 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">Upload Your Legal Document</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Upload your PDF, DOCX, or TXT file to get AI-powered insights, summaries, and risk analysis.
            </p>
          </div>

          {!isProcessing ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Upload Area */}
              <Card className="border-2 border-dashed">
                <CardContent className="p-8">
                  <div
                    className={cn(
                      "border-2 border-dashed rounded-lg p-8 text-center transition-colors",
                      dragActive ? "border-accent bg-accent/5" : "border-muted-foreground/25",
                      uploadedFile ? "border-green-500 bg-green-50" : "",
                    )}
                    onDragEnter={handleDrag}
                    onDragLeave={handleDrag}
                    onDragOver={handleDrag}
                    onDrop={handleDrop}
                  >
                    {uploadedFile ? (
                      <div className="space-y-4">
                        <CheckCircle className="h-12 w-12 text-green-500 mx-auto" />
                        <div>
                          <p className="font-semibold text-green-700">File uploaded successfully!</p>
                          <div className="mt-4 p-4 bg-white rounded-lg border text-left">
                            <div className="flex items-center gap-3">
                              <span className="text-2xl">{getFileIcon(uploadedFile.type)}</span>
                              <div className="flex-1">
                                <p className="font-medium">{uploadedFile.name}</p>
                                <p className="text-sm text-muted-foreground">
                                  {formatFileSize(uploadedFile.size)} •{" "}
                                  {new Date(uploadedFile.lastModified).toLocaleDateString()}
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <Upload className="h-12 w-12 text-muted-foreground mx-auto" />
                        <div>
                          <p className="text-lg font-medium">Drop your document here</p>
                          <p className="text-muted-foreground">or click to browse files</p>
                        </div>
                        <input
                          type="file"
                          accept=".pdf,.docx,.txt"
                          onChange={handleFileInput}
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        />
                      </div>
                    )}
                  </div>

                  <div className="mt-6 space-y-2 text-sm text-muted-foreground">
                    <p>Supported formats: PDF, DOCX, TXT</p>
                    <p>Maximum file size: 10MB</p>
                    <p>Your documents are processed securely and privately</p>
                  </div>

                  {uploadedFile && (
                    <div className="mt-6 flex gap-3">
                      <Button onClick={startProcessing} className="flex-1">
                        <FileText className="mr-2 h-4 w-4" />
                        Start AI Analysis
                      </Button>
                      <Button variant="outline" onClick={() => setUploadedFile(null)}>
                        Remove
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Information Panel */}
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Eye className="h-5 w-5 text-accent" />
                      What happens next?
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex gap-3">
                      <div className="w-6 h-6 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-xs font-bold text-accent">1</span>
                      </div>
                      <div>
                        <p className="font-medium">Secure Upload</p>
                        <p className="text-sm text-muted-foreground">Your document is encrypted and stored securely</p>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <div className="w-6 h-6 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-xs font-bold text-accent">2</span>
                      </div>
                      <div>
                        <p className="font-medium">AI Analysis</p>
                        <p className="text-sm text-muted-foreground">
                          Advanced AI processes your document for insights
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <div className="w-6 h-6 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-xs font-bold text-accent">3</span>
                      </div>
                      <div>
                        <p className="font-medium">Get Results</p>
                        <p className="text-sm text-muted-foreground">View summaries, risks, and ask questions</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <AlertCircle className="h-5 w-5 text-accent" />
                      Privacy & Security
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2 text-sm text-muted-foreground">
                    <p>• Documents are processed with enterprise-grade encryption</p>
                    <p>• No permanent storage of your personal documents</p>
                    <p>• AI processing happens in secure, isolated environments</p>
                    <p>• Your data is never shared with third parties</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          ) : (
            /* Processing State */
            <Card className="max-w-2xl mx-auto">
              <CardHeader className="text-center">
                <CardTitle>Processing Your Document</CardTitle>
                <CardDescription>Our AI is analyzing your legal document. This may take a few moments.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>{processingStep}</span>
                    <span>{processingProgress}%</span>
                  </div>
                  <Progress value={processingProgress} className="h-2" />
                </div>

                {uploadedFile && (
                  <div className="p-4 bg-muted rounded-lg">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{getFileIcon(uploadedFile.type)}</span>
                      <div>
                        <p className="font-medium">{uploadedFile.name}</p>
                        <p className="text-sm text-muted-foreground">{formatFileSize(uploadedFile.size)}</p>
                      </div>
                    </div>
                  </div>
                )}

                <div className="text-center text-sm text-muted-foreground">
                  <p>Please don't close this page while processing is in progress.</p>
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
