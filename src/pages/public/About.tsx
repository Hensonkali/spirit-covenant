import { Target, Eye, Heart, BookOpen, Flame, Users } from 'lucide-react';

export default function About() {
  return (
    <div className="flex flex-col">
      {/* Page Header */}
      <section className="bg-muted/30 py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About Us</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Learn more about Spirit Covenant International Ministry and our mission to spread the Gospel.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <Target className="h-6 w-6 text-primary" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold">Our Mission</h2>
              </div>
              <p className="text-muted-foreground text-lg leading-relaxed">
                To proclaim the Gospel of Jesus Christ, make disciples of all nations, 
                and equip believers for works of ministry through the power of the Holy Spirit. 
                We are committed to demonstrating God's love through prophetic ministry, 
                deliverance, and spiritual revival.
              </p>
            </div>
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <Eye className="h-6 w-6 text-primary" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold">Our Vision</h2>
              </div>
              <p className="text-muted-foreground text-lg leading-relaxed">
                To see lives transformed by the power of God, raising a generation of 
                Spirit-filled believers who will impact their communities and the world 
                for Christ. We envision a church where every member is equipped and 
                empowered to fulfill their God-given purpose.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Core Values</h2>
            <p className="text-muted-foreground text-lg">
              These principles guide everything we do as a church family.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Value 1 */}
            <div className="bg-card border rounded-xl p-6">
              <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <BookOpen className="h-7 w-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Scripture-Based</h3>
              <p className="text-muted-foreground">
                We believe in the absolute authority of God's Word as the foundation 
                for all teaching, doctrine, and life application.
              </p>
            </div>

            {/* Value 2 */}
            <div className="bg-card border rounded-xl p-6">
              <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <Flame className="h-7 w-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Spirit-Led</h3>
              <p className="text-muted-foreground">
                We are guided by the Holy Spirit in all we do, seeking His presence, 
                power, and direction in our services and daily lives.
              </p>
            </div>

            {/* Value 3 */}
            <div className="bg-card border rounded-xl p-6">
              <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <Heart className="h-7 w-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Love & Compassion</h3>
              <p className="text-muted-foreground">
                We demonstrate Christ's love through genuine care, support, and 
                compassion for one another and our community.
              </p>
            </div>

            {/* Value 4 */}
            <div className="bg-card border rounded-xl p-6">
              <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <Users className="h-7 w-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Community</h3>
              <p className="text-muted-foreground">
                We are a family that supports, encourages, and grows together 
                in faith and fellowship.
              </p>
            </div>

            {/* Value 5 */}
            <div className="bg-card border rounded-xl p-6">
              <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <Target className="h-7 w-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Excellence</h3>
              <p className="text-muted-foreground">
                We strive for excellence in all we do, offering our best to God 
                in worship, service, and ministry.
              </p>
            </div>

            {/* Value 6 */}
            <div className="bg-card border rounded-xl p-6">
              <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <Eye className="h-7 w-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Evangelism</h3>
              <p className="text-muted-foreground">
                We are passionate about sharing the Gospel and reaching the lost 
                with the message of salvation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What We Believe */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">What We Believe</h2>
            
            <div className="space-y-6">
              <div className="bg-card border rounded-xl p-6">
                <h3 className="text-xl font-semibold mb-3">The Bible</h3>
                <p className="text-muted-foreground">
                  We believe the Bible is the inspired, infallible, and authoritative 
                  Word of God. It is the supreme and final authority for all matters 
                  of faith and conduct.
                </p>
              </div>

              <div className="bg-card border rounded-xl p-6">
                <h3 className="text-xl font-semibold mb-3">God</h3>
                <p className="text-muted-foreground">
                  We believe in one God, eternally existing in three persons: 
                  Father, Son, and Holy Spirit. Each person of the Trinity is 
                  fully God, yet there is only one God.
                </p>
              </div>

              <div className="bg-card border rounded-xl p-6">
                <h3 className="text-xl font-semibold mb-3">Jesus Christ</h3>
                <p className="text-muted-foreground">
                  We believe in Jesus Christ, the Son of God, who was conceived 
                  by the Holy Spirit, born of the Virgin Mary, lived a sinless life, 
                  died on the cross for our sins, rose from the dead, and will return 
                  in glory.
                </p>
              </div>

              <div className="bg-card border rounded-xl p-6">
                <h3 className="text-xl font-semibold mb-3">The Holy Spirit</h3>
                <p className="text-muted-foreground">
                  We believe in the Holy Spirit, who convicts the world of sin, 
                  regenerates believers, indwells every Christian, and empowers 
                  us for service and holy living.
                </p>
              </div>

              <div className="bg-card border rounded-xl p-6">
                <h3 className="text-xl font-semibold mb-3">Salvation</h3>
                <p className="text-muted-foreground">
                  We believe salvation is by grace through faith in Jesus Christ alone. 
                  It is a free gift of God, not earned by works, received by repenting 
                  of sin and trusting in Christ.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Join Us CTA */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Be Part of Our Family</h2>
          <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
            We invite you to join us for a service and experience the warmth of our community.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center justify-center rounded-md bg-white text-primary px-6 py-3 text-base font-medium hover:bg-white/90 transition-colors"
          >
            Plan Your Visit
          </a>
        </div>
      </section>
    </div>
  );
}
