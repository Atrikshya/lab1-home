"use client"

import { Button } from "@/components/ui/button"

export default function LabHomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background to-muted flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-foreground mb-4 text-balance">Welcome to Home Page of Lab</h1>
          <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
            This is the main entry page for our academic laboratory assignment. Here you can explore the fundamentals of
            web development using React and Next.js. Please register or login to continue with your laboratory work.
          </p>
        </div>

        {/* Buttons Container */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            size="lg"
            className="px-8 py-6 text-lg font-semibold"
            onClick={() => alert("Register button clicked")}
          >
            Register
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="px-8 py-6 text-lg font-semibold bg-transparent"
            onClick={() => alert("Login button clicked")}
          >
            Login
          </Button>
        </div>

        {/* Footer Note */}
        <div className="mt-16 text-center text-sm text-muted-foreground">
          <p>Lab Assignment • Single Page Application</p>
        </div>
      </div>
    </main>
  )
}
