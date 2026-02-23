import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '@/lib/supabase'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Alert, AlertDescription } from '@/components/ui/alert'

export default function AdminLogin() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  async function sendMagicLink(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setMessage(null)

    const clean = email.trim().toLowerCase()
    if (!clean) {
      setError('Please enter your email address.')
      setLoading(false)
      return
    }

    const { error } = await supabase.auth.signInWithOtp({
      email: clean,
      options: {
        emailRedirectTo: `${window.location.origin}/admin`,
      },
    })

    if (error) {
      setError(error.message)
      setLoading(false)
      return
    }

    setMessage('Check your email. Click the login link to continue.')
    setLoading(false)
  }

  async function continueIfLoggedIn() {
    const { data } = await supabase.auth.getSession()
    if (data.session) navigate('/admin')
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-10 bg-background">
      <div className="w-full max-w-md">
        <div className="mb-6 text-center">
          <Link to="/" className="inline-flex items-center gap-2">
            <img src="/assets/logo.jpg" alt="Spirit Covenant" className="h-10 w-10 rounded-full" />
            <span className="font-semibold">Spirit Covenant Admin</span>
          </Link>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Admin Login</CardTitle>
            <CardDescription>
              Only approved admin emails can manage the website.
              <br />
              Enter your email to receive a secure login link.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={sendMagicLink} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  required
                />
              </div>

              {error && (
                <Alert variant="destructive">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              {message && (
                <Alert>
                  <AlertDescription>{message}</AlertDescription>
                </Alert>
              )}

              <div className="flex gap-2">
                <Button type="submit" disabled={loading} className="flex-1">
                  {loading ? 'Sending…' : 'Send login link'}
                </Button>
                <Button type="button" variant="outline" onClick={continueIfLoggedIn}>
                  I already clicked it
                </Button>
              </div>

              <p className="text-xs text-muted-foreground">
                Tip: The link opens in your browser and logs you in automatically.
              </p>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
