import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { mockJudges } from '../data/mockData';
import { getAllCategories } from '../data/categories';

export default function JudgesPage() {
  const categories = getAllCategories();

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Header */}
      <div className="max-w-3xl mb-12">
        <h1 className="text-4xl mb-4">Meet Our Judges Panel</h1>
        <p className="text-lg text-muted-foreground">
          Our expert panel brings years of experience and professional insight to ensure fair and comprehensive evaluation of all contestants.
        </p>
      </div>

      {/* Judges Grid */}
      <div className="grid md:grid-cols-2 gap-8 mb-16">
        {mockJudges.map(judge => (
          <Card key={judge.id} className="overflow-hidden">
            <div className="flex flex-col sm:flex-row">
              <div className="w-full sm:w-48 h-64 sm:h-auto">
                <img
                  src={judge.photoUrl}
                  alt={judge.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1">
                <CardHeader>
                  <CardTitle>{judge.name}</CardTitle>
                  <CardDescription>
                    {judge.expertise.join(' • ')}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">{judge.bio}</p>
                  
                  <div>
                    <p className="text-sm font-medium mb-2">Judging Categories:</p>
                    <div className="flex flex-wrap gap-2">
                      {judge.categories.map(catId => {
                        const category = categories.find(c => c.id === catId);
                        return category ? (
                          <Badge key={catId} variant="secondary">{category.name}</Badge>
                        ) : null;
                      })}
                    </div>
                  </div>
                </CardContent>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Judging Process */}
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl mb-8 text-center">Our Judging Process</h2>
        
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <Card>
            <CardHeader>
              <div className="text-3xl font-bold text-primary mb-2">1</div>
              <CardTitle>Independent Scoring</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              Each judge scores contestants independently using predefined rubrics specific to each category.
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="text-3xl font-bold text-primary mb-2">2</div>
              <CardTitle>Weighted Calculation</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              Scores are weighted according to category criteria and combined with audience votes for the final tally.
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="text-3xl font-bold text-primary mb-2">3</div>
              <CardTitle>Transparent Results</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              All scores are electronically logged and can be audited to ensure complete transparency.
            </CardContent>
          </Card>
        </div>

        {/* Judging Criteria Info */}
        <Card>
          <CardHeader>
            <CardTitle>Category-Specific Evaluation</CardTitle>
            <CardDescription>Fair assessment within each talent type</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-muted-foreground">
            <p>
              Each talent category has unique evaluation criteria designed by our expert judges. For example:
            </p>
            <ul className="list-disc list-inside space-y-2">
              <li><strong>Modelling:</strong> Stage presence (40%), Talent performance (20%), Styling (15%), Audience engagement (15%), Personality (10%)</li>
              <li><strong>Music & Dance:</strong> Technical skill (50%), Creativity (20%), Performance (20%), Audience engagement (10%)</li>
              <li><strong>Visual Arts:</strong> Technical skill (40%), Creativity (30%), Presentation (20%), Audience engagement (10%)</li>
            </ul>
            <p className="mt-4">
              This independent category assessment ensures that contestants are compared fairly with others in their discipline, 
              not across different talent types.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
