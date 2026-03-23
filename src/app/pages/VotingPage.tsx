import { useState } from 'react';
import { Vote, Check, Trophy, AlertCircle } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Alert, AlertDescription } from '../components/ui/alert';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { mockContestants } from '../data/mockData';
import { getMainCategories, getAllCategories } from '../data/categories';
import { toast } from 'sonner';

export default function VotingPage() {
  const [votedContestants, setVotedContestants] = useState<Set<string>>(new Set());
  const mainCategories = getMainCategories();
  const allCategories = getAllCategories();

  const handleVote = (contestantId: string, contestantName: string) => {
    setVotedContestants(prev => new Set(prev).add(contestantId));
    toast.success(`Vote cast for ${contestantName}!`, {
      description: 'Your vote has been recorded successfully.'
    });
  };

  const getContestantsByCategory = (categoryId: string) => {
    return mockContestants.filter(c => c.category === categoryId && c.status !== 'pending');
  };

  const ContestantVoteCard = ({ contestant }: { contestant: any }) => {
    const hasVoted = votedContestants.has(contestant.id);
    const category = allCategories.find(c => c.id === contestant.category);

    return (
      <Card className="overflow-hidden">
        <div className="flex flex-col sm:flex-row">
          <div className="relative w-full sm:w-32 h-40 sm:h-auto overflow-hidden">
            <img
              src={contestant.photoUrl}
              alt={contestant.name}
              className="w-full h-full object-cover"
            />
            {contestant.status === 'finalist' && (
              <div className="absolute top-2 left-2">
                <Badge className="bg-yellow-500">Finalist</Badge>
              </div>
            )}
          </div>
          <div className="flex-1 p-4">
            <div className="flex items-start justify-between mb-2">
              <div>
                <h3 className="font-semibold">{contestant.name}</h3>
                <p className="text-sm text-muted-foreground">{contestant.location} • Age {contestant.age}</p>
              </div>
              {hasVoted && (
                <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                  <Check className="h-3 w-3 mr-1" />
                  Voted
                </Badge>
              )}
            </div>
            <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{contestant.bio}</p>
            <div className="flex items-center justify-between">
              <Badge variant="secondary">{category?.name}</Badge>
              <Button
                size="sm"
                onClick={() => handleVote(contestant.id, contestant.name)}
                disabled={hasVoted}
              >
                {hasVoted ? (
                  <>
                    <Check className="mr-2 h-4 w-4" />
                    Voted
                  </>
                ) : (
                  <>
                    <Vote className="mr-2 h-4 w-4" />
                    Vote
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      </Card>
    );
  };

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Header */}
      <div className="max-w-3xl mb-8">
        <h1 className="text-4xl mb-4">Vote for Your Favorite Contestants</h1>
        <p className="text-lg text-muted-foreground">
          Support your favorite contestants by casting your vote. Each category has independent voting.
        </p>
      </div>

      {/* Voting Info */}
      <Alert className="mb-8 border-blue-200 bg-blue-50">
        <AlertCircle className="h-4 w-4 text-blue-600" />
        <AlertDescription className="text-blue-900">
          <strong>Voting Guidelines:</strong> You can vote once per contestant. Audience votes contribute 15% to the final score in main categories (Mister & Miss Mitunguu) and 10% in supporting categories. Voting is category-specific and fair.
        </AlertDescription>
      </Alert>

      {/* Vote Summary */}
      {votedContestants.size > 0 && (
        <Card className="mb-8 bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200">
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <Trophy className="h-6 w-6 text-purple-600" />
              <div>
                <p className="font-semibold">You've cast {votedContestants.size} {votedContestants.size === 1 ? 'vote' : 'votes'}</p>
                <p className="text-sm text-muted-foreground">Thank you for supporting our talented contestants!</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Voting Tabs */}
      <Tabs defaultValue="main" className="space-y-6">
        <TabsList>
          <TabsTrigger value="main">Main Categories</TabsTrigger>
          <TabsTrigger value="all">All Categories</TabsTrigger>
        </TabsList>

        <TabsContent value="main" className="space-y-8">
          {mainCategories.map(category => {
            const contestants = getContestantsByCategory(category.id);
            
            return (
              <div key={category.id}>
                <div className="mb-4">
                  <h2 className="text-2xl font-semibold mb-2">{category.name}</h2>
                  <p className="text-muted-foreground">{category.description}</p>
                </div>
                
                {contestants.length > 0 ? (
                  <div className="grid gap-4">
                    {contestants.map(contestant => (
                      <ContestantVoteCard key={contestant.id} contestant={contestant} />
                    ))}
                  </div>
                ) : (
                  <Card>
                    <CardContent className="p-12 text-center text-muted-foreground">
                      No contestants available for voting in this category yet.
                    </CardContent>
                  </Card>
                )}
              </div>
            );
          })}
        </TabsContent>

        <TabsContent value="all" className="space-y-8">
          {allCategories.map(category => {
            const contestants = getContestantsByCategory(category.id);
            
            if (contestants.length === 0) return null;

            return (
              <div key={category.id}>
                <div className="mb-4 flex items-center gap-3">
                  <h2 className="text-2xl font-semibold">{category.name}</h2>
                  {category.isMainCategory && (
                    <Badge className="bg-gradient-to-r from-purple-600 to-pink-600">Main Category</Badge>
                  )}
                </div>
                
                <div className="grid gap-4">
                  {contestants.map(contestant => (
                    <ContestantVoteCard key={contestant.id} contestant={contestant} />
                  ))}
                </div>
              </div>
            );
          })}
        </TabsContent>
      </Tabs>

      {/* Additional Info */}
      <Card className="mt-12">
        <CardHeader>
          <CardTitle>How Voting Works</CardTitle>
          <CardDescription>Understanding the voting and judging process</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h4 className="font-medium mb-2">Audience Vote Weight</h4>
            <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
              <li>Main Categories (Mister & Miss Mitunguu): 15% of final score</li>
              <li>Supporting Categories: 10% of final score</li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium mb-2">Judge Score Weight</h4>
            <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
              <li>Main Categories: 85% of final score</li>
              <li>Supporting Categories: 90% of final score</li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium mb-2">Fairness & Transparency</h4>
            <p className="text-sm text-muted-foreground">
              All votes are recorded and verified. Categories are evaluated independently to ensure 
              fair comparison within each talent type. Results are audited for transparency.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
