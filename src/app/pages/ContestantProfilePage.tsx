import { Link, useParams } from 'react-router';
import { ArrowLeft, MapPin, Calendar, Award, Vote, Share2, Facebook, Instagram, Twitter } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Separator } from '../components/ui/separator';
import { mockContestants } from '../data/mockData';
import { getCategoryById } from '../data/categories';
import { toast } from 'sonner';

export default function ContestantProfilePage() {
  const { contestantId } = useParams<{ contestantId: string }>();
  const contestant = mockContestants.find(c => c.id === contestantId);
  const category = contestant ? getCategoryById(contestant.category) : null;

  if (!contestant) {
    return (
      <div className="container mx-auto px-4 py-12">
        <Card>
          <CardContent className="p-12 text-center">
            <p className="text-muted-foreground">Contestant not found</p>
            <Button asChild className="mt-4">
              <Link to="/contestants">Back to Contestants</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const handleVote = () => {
    toast.success(`Vote cast for ${contestant.name}!`);
  };

  const handleShare = (platform: string) => {
    toast.success(`Sharing on ${platform}`);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header Image */}
      <div className="relative h-96 bg-gradient-to-br from-purple-700 via-pink-600 to-orange-500">
        <div className="absolute inset-0 bg-black/30"></div>
        {contestant.photoUrl && (
          <img
            src={contestant.photoUrl}
            alt={contestant.name}
            className="absolute inset-0 w-full h-full object-cover opacity-30"
          />
        )}
      </div>

      <div className="container mx-auto px-4">
        {/* Back Button */}
        <div className="pt-6 pb-4">
          <Button variant="ghost" asChild>
            <Link to="/contestants">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Contestants
            </Link>
          </Button>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 pb-16">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Profile Card */}
            <Card className="-mt-32 relative z-10">
              <CardContent className="p-8">
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="w-48 h-48 rounded-lg overflow-hidden flex-shrink-0 mx-auto md:mx-0">
                    <img
                      src={contestant.photoUrl}
                      alt={contestant.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 text-center md:text-left">
                    <div className="flex flex-col md:flex-row md:items-center gap-3 mb-3">
                      <h1 className="text-3xl">{contestant.name}</h1>
                      {contestant.status === 'finalist' && (
                        <Badge className="bg-yellow-500 w-fit mx-auto md:mx-0">Finalist</Badge>
                      )}
                      {contestant.status === 'winner' && (
                        <Badge className="bg-green-500 w-fit mx-auto md:mx-0">Winner</Badge>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-4 text-muted-foreground justify-center md:justify-start mb-4">
                      <div className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        <span>{contestant.location}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        <span>Age {contestant.age}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Award className="h-4 w-4" />
                        <span>{category?.name}</span>
                      </div>
                    </div>
                    <div className="flex gap-3 justify-center md:justify-start">
                      <Button onClick={handleVote}>
                        <Vote className="mr-2 h-4 w-4" />
                        Vote for {contestant.name.split(' ')[0]}
                      </Button>
                      <Button variant="outline">
                        <Share2 className="mr-2 h-4 w-4" />
                        Share
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Bio */}
            <Card>
              <CardHeader>
                <CardTitle>About</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{contestant.bio}</p>
              </CardContent>
            </Card>

            {/* Talent Description */}
            {contestant.talentDescription && (
              <Card>
                <CardHeader>
                  <CardTitle>Talent Showcase</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{contestant.talentDescription}</p>
                </CardContent>
              </Card>
            )}

            {/* Achievements */}
            {contestant.achievements && contestant.achievements.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Achievements</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {contestant.achievements.map((achievement, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <Award className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-muted-foreground">{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )}

            {/* Media Gallery */}
            <Card>
              <CardHeader>
                <CardTitle>Media Gallery</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="aspect-square bg-slate-200 rounded-lg overflow-hidden">
                      <img
                        src={contestant.photoUrl}
                        alt={`${contestant.name} - Photo ${i}`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Category Info */}
            <Card>
              <CardHeader>
                <CardTitle>Category</CardTitle>
              </CardHeader>
              <CardContent>
                <Badge className="mb-3">{category?.name}</Badge>
                <p className="text-sm text-muted-foreground mb-4">{category?.description}</p>
                <Button variant="outline" size="sm" asChild className="w-full">
                  <Link to={`/categories/${contestant.category}`}>View Category</Link>
                </Button>
              </CardContent>
            </Card>

            {/* Social Links */}
            {contestant.socialLinks && (
              <Card>
                <CardHeader>
                  <CardTitle>Connect</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {contestant.socialLinks.facebook && (
                    <Button variant="outline" className="w-full justify-start" onClick={() => handleShare('Facebook')}>
                      <Facebook className="mr-2 h-4 w-4" />
                      Facebook
                    </Button>
                  )}
                  {contestant.socialLinks.instagram && (
                    <Button variant="outline" className="w-full justify-start" onClick={() => handleShare('Instagram')}>
                      <Instagram className="mr-2 h-4 w-4" />
                      Instagram
                    </Button>
                  )}
                  {contestant.socialLinks.twitter && (
                    <Button variant="outline" className="w-full justify-start" onClick={() => handleShare('Twitter')}>
                      <Twitter className="mr-2 h-4 w-4" />
                      Twitter
                    </Button>
                  )}
                </CardContent>
              </Card>
            )}

            {/* Share Profile */}
            <Card>
              <CardHeader>
                <CardTitle>Share Profile</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="outline" className="w-full" onClick={() => handleShare('Facebook')}>
                  <Facebook className="mr-2 h-4 w-4" />
                  Share on Facebook
                </Button>
                <Button variant="outline" className="w-full" onClick={() => handleShare('Twitter')}>
                  <Twitter className="mr-2 h-4 w-4" />
                  Share on Twitter
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
