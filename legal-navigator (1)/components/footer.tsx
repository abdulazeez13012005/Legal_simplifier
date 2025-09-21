import { Scale } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border bg-muted/50">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <Scale className="h-5 w-5 text-accent" />
              <span className="font-bold text-lg">Legal Navigator</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Making law accessible to everyone through AI-powered document analysis.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="font-semibold">Important Notice</h3>
            <p className="text-sm text-muted-foreground">
              This tool provides general information only and is not legal advice. For serious legal matters, please
              consult with a qualified attorney.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="font-semibold">Privacy & Security</h3>
            <p className="text-sm text-muted-foreground">
              Your documents are processed securely and privately. We do not store your personal legal documents
              permanently.
            </p>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border text-center text-sm text-muted-foreground">
          © 2024 Legal Document Navigator. Built with AI to democratize legal understanding.
        </div>
      </div>
    </footer>
  )
}
