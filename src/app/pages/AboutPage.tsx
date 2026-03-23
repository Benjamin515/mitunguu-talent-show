import { Award, Target, Heart, CheckCircle2, Users, Shield } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';

export default function AboutPage() {
  const values = [
    {
      icon: Target,
      title: 'Excellence',
      description: 'We celebrate exceptional talent and strive for the highest standards in every performance.'
    },
    {
      icon: Heart,
      title: 'Community',
      description: 'Building a supportive environment where talent thrives and community bonds strengthen.'
    },
    {
      icon: Shield,
      title: 'Integrity',
      description: 'Transparent judging, fair evaluation, and ethical practices in all aspects of the show.'
    },
    {
      icon: Users,
      title: 'Inclusivity',
      description: 'Welcoming all talents regardless of background, celebrating diversity in skill and expression.'
    }
  ];

  const judgingFeatures = [
    'Independent category evaluation ensures fair comparison within talent types',
    'Weighted scoring system combining professional judges (85%) and audience participation (15%)',
    'Clear, predefined scoring rubrics for each category',
    'Transparent tie-breaking mechanisms with documented procedures',
    'Electronic score logging for verification and audit',
    'Real-time score monitoring by event administrators'
  ];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-br from-purple-700 via-pink-600 to-orange-500 text-white py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <Badge className="mb-4 bg-white/20 backdrop-blur-sm border-white/30">About Us</Badge>
            <h1 className="text-4xl md:text-5xl mb-6">
              Celebrating Talent, Culture & Community
            </h1>
            <p className="text-xl text-white/90">
              Mitunguu Talent Show is more than a competition—it's a platform for discovering, 
              nurturing, and celebrating the exceptional talents within Meru County.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <div className="h-12 w-12 rounded-lg bg-purple-100 flex items-center justify-center mb-4">
                <Target className="h-6 w-6 text-purple-600" />
              </div>
              <CardTitle className="text-2xl">Our Mission</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              To discover, showcase, and celebrate diverse talents in Meru County, providing a 
              professional platform for individuals to express their creativity, build confidence, 
              and contribute to our vibrant cultural heritage.
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="h-12 w-12 rounded-lg bg-pink-100 flex items-center justify-center mb-4">
                <Award className="h-6 w-6 text-pink-600" />
              </div>
              <CardTitle className="text-2xl">Our Vision</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              To become the premier talent showcase platform in Kenya, recognized for integrity, 
              inclusivity, and excellence, while preserving cultural heritage and inspiring the 
              next generation of performers and artists.
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Values */}
      <section className="bg-slate-50 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl mb-4">Our Core Values</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value) => (
              <Card key={value.title} className="text-center">
                <CardContent className="pt-8">
                  <div className="h-14 w-14 rounded-full bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center mx-auto mb-4">
                    <value.icon className="h-7 w-7 text-white" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{value.title}</h3>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Judging & Transparency */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl mb-4">Judging & Transparency</h2>
            <p className="text-lg text-muted-foreground">
              We maintain the highest standards of fairness and integrity
            </p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>How We Ensure Fair Evaluation</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {judgingFeatures.map((feature, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <p className="text-muted-foreground">{feature}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 p-6 bg-blue-50 rounded-lg border border-blue-200">
                <h4 className="font-semibold mb-2 text-blue-900">Independent Category Assessment</h4>
                <p className="text-sm text-blue-800">
                  Each talent category is evaluated independently with category-specific criteria. 
                  This means a vocalist is only compared with other vocalists, dancers with dancers, 
                  and so on—ensuring fair and meaningful evaluation within each discipline.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* History & Achievements */}
      <section className="bg-slate-50 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl mb-8 text-center">History & Achievements</h2>
            
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>2025 Season Highlights</CardTitle>
                </CardHeader>
                <CardContent className="text-muted-foreground">
                  <ul className="space-y-2 list-disc list-inside">
                    <li>Over 150 contestants participated across 18 talent categories</li>
                    <li>12,000+ audience votes cast during the season</li>
                    <li>Successful partnership with 8 major sponsors</li>
                    <li>Live broadcasts reached over 50,000 viewers</li>
                    <li>Winner Sarah Muthoni went on to represent Kenya at African Fashion Week</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Community Impact</CardTitle>
                </CardHeader>
                <CardContent className="text-muted-foreground">
                  <p>
                    The Mitunguu Talent Show has become a cornerstone of cultural expression in Meru County. 
                    We've helped launch the careers of numerous artists, musicians, and performers while 
                    preserving and promoting Meru's rich cultural heritage through our Cultural Heritage category.
                  </p>
                  <p className="mt-4">
                    Beyond the competition, we've created a supportive community where talent is nurtured, 
                    mentorship is provided, and opportunities are created for local artists to shine on 
                    regional and national stages.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Rules & Regulations */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl mb-8">Rules & Regulations</h2>
          
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Participation Criteria</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-muted-foreground">
                <p>• Participants must be residents of Meru County or have strong community ties</p>
                <p>• Age requirements vary by category (see specific category pages)</p>
                <p>• Contestants under 18 require parental/guardian consent</p>
                <p>• All submitted materials must be original or properly licensed</p>
                <p>• Participants agree to abide by the show's code of conduct</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Ethical Standards</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-muted-foreground">
                <p>• No plagiarism or copyright infringement will be tolerated</p>
                <p>• Respectful behavior toward judges, staff, and fellow contestants is mandatory</p>
                <p>• Contestants must not engage in vote manipulation or fraudulent activities</p>
                <p>• All performances must be appropriate for family audiences</p>
                <p>• Decisions of the judges and organizers are final</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Data Protection & Privacy</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground">
                <p>
                  We take privacy seriously. All contestant information is handled in accordance with 
                  data protection regulations. Photos, videos, and personal information submitted will 
                  only be used for show promotion and documentation. Participants retain rights to their 
                  creative works while granting the show license to use submissions for promotional purposes.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}