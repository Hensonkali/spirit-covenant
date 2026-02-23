import { useState } from 'react';
import { Heart, Send, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { toast } from 'sonner';

export default function PrayerRequest() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    request: '',
    isPrivate: false,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name.trim() || !formData.request.trim()) {
      toast.error('Please fill in all required fields');
      return;
    }

    setIsSubmitting(true);

    // Simulate submission - in production this would save to Supabase
    setTimeout(() => {
      setIsSubmitted(true);
      toast.success('Prayer request submitted successfully!');
      setIsSubmitting(false);
    }, 1000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  if (isSubmitted) {
    return (
      <div className="flex flex-col">
        {/* Page Header */}
        <section className="bg-muted/30 py-16 md:py-24">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Prayer Request</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Submit your prayer request and our prayer team will intercede for you.
            </p>
          </div>
        </section>

        {/* Success Message */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-md mx-auto text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="h-10 w-10 text-green-600" />
              </div>
              <h2 className="text-2xl font-bold mb-4">Thank You!</h2>
              <p className="text-muted-foreground mb-8">
                Your prayer request has been submitted successfully. Our prayer team 
                will intercede for you. May God bless you and answer your prayers 
                according to His will.
              </p>
              <div className="space-y-3">
                <a href="/">
                  <Button className="w-full">Return Home</Button>
                </a>
                <button
                  onClick={() => {
                    setIsSubmitted(false);
                    setFormData({
                      name: '',
                      email: '',
                      phone: '',
                      request: '',
                      isPrivate: false,
                    });
                  }}
                  className="w-full text-muted-foreground hover:text-foreground transition-colors"
                >
                  Submit Another Request
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="flex flex-col">
      {/* Page Header */}
      <section className="bg-muted/30 py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Prayer Request</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Submit your prayer request and our prayer team will intercede for you.
          </p>
        </div>
      </section>

      {/* Form */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="bg-card border rounded-xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <Heart className="h-8 w-8 text-primary" />
                <h2 className="text-2xl font-bold">Submit Your Request</h2>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name */}
                <div className="space-y-2">
                  <Label htmlFor="name">
                    Your Name <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    required
                  />
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email (optional)"
                  />
                </div>

                {/* Phone */}
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter your phone number (optional)"
                  />
                </div>

                {/* Prayer Request */}
                <div className="space-y-2">
                  <Label htmlFor="request">
                    Prayer Request <span className="text-red-500">*</span>
                  </Label>
                  <Textarea
                    id="request"
                    name="request"
                    value={formData.request}
                    onChange={handleChange}
                    placeholder="Share your prayer request..."
                    rows={6}
                    required
                  />
                </div>

                {/* Privacy Checkbox */}
                <div className="flex items-start gap-3">
                  <Checkbox
                    id="isPrivate"
                    checked={formData.isPrivate}
                    onCheckedChange={(checked) =>
                      setFormData((prev) => ({ ...prev, isPrivate: checked as boolean }))
                    }
                  />
                  <div className="space-y-1">
                    <Label htmlFor="isPrivate" className="font-normal cursor-pointer">
                      Keep this request private
                    </Label>
                    <p className="text-sm text-muted-foreground">
                      Only church leadership will see your request
                    </p>
                  </div>
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  className="w-full gap-2"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <span className="animate-spin">⏳</span>
                      Submitting...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Submit Prayer Request
                    </>
                  )}
                </Button>
              </form>
            </div>

            {/* Scripture */}
            <div className="mt-12 text-center">
              <blockquote className="text-lg italic text-muted-foreground mb-2">
                "Therefore confess your sins to each other and pray for each other 
                so that you may be healed. The prayer of a righteous person is powerful 
                and effective."
              </blockquote>
              <cite className="text-primary font-medium">— James 5:16</cite>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
