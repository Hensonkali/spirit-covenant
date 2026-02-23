import { Copy, Check, Heart, Landmark } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { toast } from 'sonner';

export default function Give() {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  // Default banking details - these can be updated via admin panel when Supabase is configured
  const bankDetails = {
    bankName: 'To be updated',
    accountNumber: 'To be updated',
    accountName: 'Spirit Covenant International Ministry',
    branchCode: 'To be updated',
    instructions: 'Please use your name as reference when making deposits.',
  };

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    toast.success('Copied to clipboard!');
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <div className="flex flex-col">
      {/* Page Header */}
      <section className="bg-muted/30 py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Give</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Your generous support helps us spread the Gospel and serve our community.
          </p>
        </div>
      </section>

      {/* Giving Info */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            {/* Why Give */}
            <div className="bg-card border rounded-xl p-8 mb-12">
              <div className="flex items-center gap-3 mb-4">
                <Heart className="h-8 w-8 text-primary" />
                <h2 className="text-2xl font-bold">Why We Give</h2>
              </div>
              <p className="text-muted-foreground mb-4">
                Giving is an act of worship and obedience to God. Your tithes and offerings 
                enable us to:
              </p>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-primary">•</span>
                  Spread the Gospel through outreach and evangelism
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary">•</span>
                  Support our church ministries and departments
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary">•</span>
                  Help those in need through community outreach
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary">•</span>
                  Maintain our church facilities and resources
                </li>
              </ul>
            </div>

            {/* Banking Details */}
            <div className="bg-card border rounded-xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <Landmark className="h-8 w-8 text-primary" />
                <h2 className="text-2xl font-bold">Banking Details</h2>
              </div>

              <div className="space-y-6">
                {/* Bank Name */}
                <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Bank</p>
                    <p className="font-medium">{bankDetails.bankName}</p>
                  </div>
                </div>

                {/* Account Number */}
                <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Account Number</p>
                    <p className="font-medium">{bankDetails.accountNumber}</p>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => copyToClipboard(bankDetails.accountNumber, 'account')}
                  >
                    {copiedField === 'account' ? (
                      <Check className="h-4 w-4 text-green-500" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </Button>
                </div>

                {/* Account Name */}
                <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Account Name</p>
                    <p className="font-medium">{bankDetails.accountName}</p>
                  </div>
                </div>

                {/* Branch Code */}
                <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Branch Code</p>
                    <p className="font-medium">{bankDetails.branchCode}</p>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => copyToClipboard(bankDetails.branchCode, 'branch')}
                  >
                    {copiedField === 'branch' ? (
                      <Check className="h-4 w-4 text-green-500" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </Button>
                </div>

                {/* Instructions */}
                <div className="mt-6 p-4 bg-primary/5 border border-primary/20 rounded-lg">
                  <p className="text-sm text-muted-foreground">
                    <strong>Note:</strong> {bankDetails.instructions}
                  </p>
                </div>
              </div>
            </div>

            {/* Scripture */}
            <div className="mt-12 text-center">
              <blockquote className="text-lg italic text-muted-foreground mb-2">
                "Bring the whole tithe into the storehouse, that there may be food in my house. 
                Test me in this," says the Lord Almighty, "and see if I will not throw open 
                the floodgates of heaven and pour out so much blessing that there will not be 
                room enough to store it."
              </blockquote>
              <cite className="text-primary font-medium">— Malachi 3:10</cite>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
