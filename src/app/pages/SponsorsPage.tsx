import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { mockSponsors } from '../data/mockData';

export default function SponsorsPage() {
  const sponsorsByTier = {
    platinum: mockSponsors.filter(s => s.tier === 'platinum'),
    gold: mockSponsors.filter(s => s.tier === 'gold'),
    silver: mockSponsors.filter(s => s.tier === 'silver'),
    bronze: mockSponsors.filter(s => s.tier === 'bronze'),
    partner: mockSponsors.filter(s => s.tier === 'partner')
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-3xl mb-12">
        <h1 className="text-4xl mb-4">Our Sponsors & Partners</h1>
        <p className="text-lg text-muted-foreground">
          Mitunguu Talent Show is made possible by the generous support of our sponsors and partners
        </p>
      </div>

      <div className="space-y-12">
        {/* Platinum Sponsors */}
        {sponsorsByTier.platinum.length > 0 && (
          <div>
            <h2 className="text-2xl mb-6 flex items-center gap-3">
              <Badge className="bg-gradient-to-r from-gray-300 to-gray-100 text-gray-900">Platinum</Badge>
              Sponsors
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {sponsorsByTier.platinum.map(sponsor => (
                <Card key={sponsor.id} className="text-center">
                  <CardContent className="p-8">
                    <img src={sponsor.logoUrl} alt={sponsor.name} className="h-24 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold mb-2">{sponsor.name}</h3>
                    {sponsor.description && (
                      <p className="text-muted-foreground mb-4">{sponsor.description}</p>
                    )}
                    {sponsor.websiteUrl && (
                      <Button variant="outline" size="sm" asChild>
                        <a href={sponsor.websiteUrl} target="_blank" rel="noopener noreferrer">
                          Visit Website
                        </a>
                      </Button>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Gold Sponsors */}
        {sponsorsByTier.gold.length > 0 && (
          <div>
            <h2 className="text-2xl mb-6 flex items-center gap-3">
              <Badge className="bg-gradient-to-r from-yellow-400 to-yellow-200 text-yellow-900">Gold</Badge>
              Sponsors
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {sponsorsByTier.gold.map(sponsor => (
                <Card key={sponsor.id} className="text-center">
                  <CardContent className="p-6">
                    <img src={sponsor.logoUrl} alt={sponsor.name} className="h-20 mx-auto mb-3" />
                    <h3 className="font-semibold mb-2">{sponsor.name}</h3>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Silver Sponsors */}
        {sponsorsByTier.silver.length > 0 && (
          <div>
            <h2 className="text-2xl mb-6 flex items-center gap-3">
              <Badge variant="secondary">Silver</Badge>
              Sponsors
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {sponsorsByTier.silver.map(sponsor => (
                <Card key={sponsor.id} className="text-center">
                  <CardContent className="p-4">
                    <img src={sponsor.logoUrl} alt={sponsor.name} className="h-16 mx-auto" />
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Become a Sponsor */}
      <Card className="mt-16 bg-gradient-to-r from-purple-600 to-pink-600 text-white border-0">
        <CardHeader>
          <CardTitle className="text-3xl text-white">Become a Sponsor</CardTitle>
          <CardDescription className="text-white/90 text-lg">
            Partner with us to support local talent and reach a wider audience
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-white/90 mb-6">
            Join our community of sponsors and help us celebrate exceptional talent while gaining exposure 
            for your brand across Meru County and beyond.
          </p>
          <Button size="lg" className="bg-white text-purple-700 hover:bg-white/90">
            Contact Us About Sponsorship
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
