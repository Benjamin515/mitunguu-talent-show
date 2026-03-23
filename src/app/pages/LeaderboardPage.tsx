import { useState } from 'react';
import { Trophy, Medal, Award, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Progress } from '../components/ui/progress';
import { mockContestants } from '../data/mockData';
import { getAllCategories } from '../data/categories';

export default function LeaderboardPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const categories = getAllCategories();

  // Mock leaderboard data with scores
  const mockLeaderboard = mockContestants
    .filter(c => c.status !== 'pending')
    .map(c => ({
      ...c,
      judgeScore: Math.floor(Math.random() * 30) + 70, // 70-100
      audienceScore: Math.floor(Math.random() * 20) + 80, // 80-100
      audienceVotes: Math.floor(Math.random() * 500) + 100
    }))
    .map(c => ({
      ...c,
      totalScore: c.judgeScore * 0.85 + c.audienceScore * 0.15
    }))
    .sort((a, b) => b.totalScore - a.totalScore);

  const filteredLeaderboard = selectedCategory === 'all' 
    ? mockLeaderboard 
    : mockLeaderboard.filter(c => c.category === selectedCategory);

  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Trophy className="h-6 w-6 text-yellow-500" />;
    if (rank === 2) return <Medal className="h-6 w-6 text-gray-400" />;
    if (rank === 3) return <Medal className="h-6 w-6 text-amber-600" />;
    return <Award className="h-5 w-5 text-muted-foreground" />;
  };

  const getRankBadge = (rank: number) => {
    if (rank === 1) return <Badge className="bg-yellow-500">1st Place</Badge>;
    if (rank === 2) return <Badge className="bg-gray-400">2nd Place</Badge>;
    if (rank === 3) return <Badge className="bg-amber-600">3rd Place</Badge>;
    return null;
  };

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Header */}
      <div className="max-w-3xl mb-8">
        <h1 className="text-4xl mb-4">Leaderboard</h1>
        <p className="text-lg text-muted-foreground">
          See how contestants rank based on combined judge scores and audience votes
        </p>
      </div>

      {/* Info Card */}
      <Card className="mb-8 border-blue-200 bg-blue-50">
        <CardContent className="p-6">
          <div className="flex items-start gap-3">
            <TrendingUp className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div className="text-blue-900 text-sm">
              <p className="font-medium mb-1">How Scores Are Calculated</p>
              <p>Final Score = (Judge Score × 85%) + (Audience Score × 15%)</p>
              <p className="mt-2 text-xs text-blue-700">
                Rankings update in real-time as votes are cast. These are preliminary rankings and may change before the final results.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Category Filter */}
      <div className="mb-8">
        <Select value={selectedCategory} onValueChange={setSelectedCategory}>
          <SelectTrigger className="max-w-xs">
            <SelectValue placeholder="Filter by category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            {categories.map(cat => (
              <SelectItem key={cat.id} value={cat.id}>{cat.name}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Leaderboard */}
      <div className="space-y-4">
        {filteredLeaderboard.map((contestant, index) => {
          const rank = index + 1;
          const category = categories.find(c => c.id === contestant.category);

          return (
            <Card key={contestant.id} className={`overflow-hidden ${rank <= 3 ? 'border-2' : ''} ${
              rank === 1 ? 'border-yellow-500' : rank === 2 ? 'border-gray-400' : rank === 3 ? 'border-amber-600' : ''
            }`}>
              <div className="flex flex-col md:flex-row items-center md:items-start gap-4 p-4 md:p-6">
                {/* Rank */}
                <div className="flex items-center justify-center w-16 md:w-20 flex-shrink-0">
                  <div className="text-center">
                    {getRankIcon(rank)}
                    <p className="text-2xl font-bold mt-2">#{rank}</p>
                  </div>
                </div>

                {/* Photo */}
                <div className="relative w-24 h-24 md:w-20 md:h-20 rounded-lg overflow-hidden flex-shrink-0">
                  <img
                    src={contestant.photoUrl}
                    alt={contestant.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Info */}
                <div className="flex-1 text-center md:text-left">
                  <div className="flex flex-col md:flex-row md:items-center gap-2 mb-2">
                    <h3 className="font-semibold text-lg">{contestant.name}</h3>
                    {getRankBadge(rank)}
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">
                    {contestant.location} • {category?.name}
                  </p>
                  <div className="flex flex-wrap gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Judge Score:</span>
                      <span className="font-medium ml-1">{contestant.judgeScore.toFixed(1)}/100</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Audience Score:</span>
                      <span className="font-medium ml-1">{contestant.audienceScore.toFixed(1)}/100</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Votes:</span>
                      <span className="font-medium ml-1">{contestant.audienceVotes.toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                {/* Total Score */}
                <div className="text-center md:text-right flex-shrink-0 w-full md:w-auto">
                  <p className="text-sm text-muted-foreground mb-1">Total Score</p>
                  <p className="text-3xl font-bold text-primary">{contestant.totalScore.toFixed(1)}</p>
                  <Progress value={contestant.totalScore} className="mt-2 w-full md:w-32" />
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {filteredLeaderboard.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center text-muted-foreground">
            No contestants found for this category
          </CardContent>
        </Card>
      )}
    </div>
  );
}
