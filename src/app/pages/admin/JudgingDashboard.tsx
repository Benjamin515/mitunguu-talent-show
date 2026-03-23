import { useState } from 'react';
import { Award, Save, CheckCircle2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { Label } from '../../components/ui/label';
import { Slider } from '../../components/ui/slider';
import { Textarea } from '../../components/ui/textarea';
import { Badge } from '../../components/ui/badge';
import { mockContestants } from '../../data/mockData';
import { getAllCategories } from '../../data/categories';
import { toast } from 'sonner';

export default function JudgingDashboard() {
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [selectedContestant, setSelectedContestant] = useState<string>('');
  const [scores, setScores] = useState<Record<string, number>>({});
  const [feedback, setFeedback] = useState('');

  const categories = getAllCategories();
  const selectedCategoryData = categories.find(c => c.id === selectedCategory);
  const contestants = selectedCategory 
    ? mockContestants.filter(c => c.category === selectedCategory && c.status !== 'pending')
    : [];
  const selectedContestantData = contestants.find(c => c.id === selectedContestant);

  const handleScoreChange = (criterion: string, value: number[]) => {
    setScores(prev => ({ ...prev, [criterion]: value[0] }));
  };

  const handleSubmitScores = () => {
    if (!selectedContestant || !selectedCategoryData) {
      toast.error('Please select a category and contestant');
      return;
    }

    const allScored = selectedCategoryData.scoringCriteria.every(
      c => scores[c.component] !== undefined
    );

    if (!allScored) {
      toast.error('Please score all criteria');
      return;
    }

    toast.success('Scores submitted successfully!', {
      description: `Scores for ${selectedContestantData?.name} have been recorded.`
    });

    // Reset form
    setScores({});
    setFeedback('');
    setSelectedContestant('');
  };

  const calculateTotalScore = () => {
    if (!selectedCategoryData) return 0;
    
    return selectedCategoryData.scoringCriteria.reduce((total, criterion) => {
      const score = scores[criterion.component] || 0;
      return total + (score * criterion.weight / 100);
    }, 0);
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-8">
        <h1 className="text-4xl mb-2">Judging Dashboard</h1>
        <p className="text-muted-foreground">Evaluate contestants and submit scores</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Selection Panel */}
        <div className="lg:col-span-1 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Select Category & Contestant</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Category</Label>
                <Select value={selectedCategory} onValueChange={(value) => {
                  setSelectedCategory(value);
                  setSelectedContestant('');
                  setScores({});
                }}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map(cat => (
                      <SelectItem key={cat.id} value={cat.id}>{cat.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {selectedCategory && (
                <div>
                  <Label>Contestant</Label>
                  <Select value={selectedContestant} onValueChange={setSelectedContestant}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select contestant" />
                    </SelectTrigger>
                    <SelectContent>
                      {contestants.map(contestant => (
                        <SelectItem key={contestant.id} value={contestant.id}>
                          {contestant.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              {selectedContestantData && (
                <div className="pt-4 border-t">
                  <div className="flex items-center gap-3 mb-3">
                    <img
                      src={selectedContestantData.photoUrl}
                      alt={selectedContestantData.name}
                      className="w-16 h-16 rounded-full object-cover"
                    />
                    <div>
                      <p className="font-medium">{selectedContestantData.name}</p>
                      <p className="text-sm text-muted-foreground">{selectedContestantData.location}</p>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">{selectedContestantData.bio}</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Scoring Panel */}
        <div className="lg:col-span-2 space-y-6">
          {selectedCategoryData && selectedContestant ? (
            <>
              <Card>
                <CardHeader>
                  <CardTitle>Scoring Criteria</CardTitle>
                  <CardDescription>Rate each criterion on a scale of 0-100</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {selectedCategoryData.scoringCriteria.map(criterion => (
                    <div key={criterion.component} className="space-y-3">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <Label>{criterion.component}</Label>
                            <Badge variant="secondary">{criterion.weight}%</Badge>
                          </div>
                          <p className="text-xs text-muted-foreground">
                            {criterion.metrics.join(', ')}
                          </p>
                        </div>
                        <span className="text-2xl font-bold ml-4">
                          {scores[criterion.component] || 0}
                        </span>
                      </div>
                      <Slider
                        value={[scores[criterion.component] || 0]}
                        onValueChange={(value) => handleScoreChange(criterion.component, value)}
                        max={100}
                        step={1}
                        className="w-full"
                      />
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Total Weighted Score</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center p-6 bg-primary/5 rounded-lg">
                    <p className="text-5xl font-bold text-primary">{calculateTotalScore().toFixed(1)}</p>
                    <p className="text-muted-foreground mt-2">out of 100</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Judge Feedback (Optional)</CardTitle>
                </CardHeader>
                <CardContent>
                  <Textarea
                    value={feedback}
                    onChange={(e) => setFeedback(e.target.value)}
                    placeholder="Provide constructive feedback for the contestant..."
                    rows={4}
                  />
                </CardContent>
              </Card>

              <Button onClick={handleSubmitScores} size="lg" className="w-full">
                <Save className="mr-2 h-5 w-5" />
                Submit Scores
              </Button>
            </>
          ) : (
            <Card>
              <CardContent className="p-12 text-center text-muted-foreground">
                <Award className="h-12 w-12 mx-auto mb-4" />
                <p>Select a category and contestant to begin judging</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}