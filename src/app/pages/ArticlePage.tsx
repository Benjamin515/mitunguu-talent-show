import { useParams, Link } from 'react-router';
import { ArrowLeft, Calendar, User } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { mockNews } from '../data/mockData';

export default function ArticlePage() {
  const { articleId } = useParams();
  const article = mockNews.find(a => a.id === articleId);

  if (!article) {
    return (
      <div className="container mx-auto px-4 py-12">
        <Card>
          <CardContent className="p-12 text-center">
            <p className="text-muted-foreground">Article not found</p>
            <Button asChild className="mt-4">
              <Link to="/news">Back to News</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <Button variant="ghost" asChild className="mb-6">
        <Link to="/news">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to News
        </Link>
      </Button>

      <article className="max-w-4xl mx-auto">
        {article.imageUrl && (
          <div className="h-96 rounded-lg overflow-hidden mb-8">
            <img src={article.imageUrl} alt={article.title} className="w-full h-full object-cover" />
          </div>
        )}

        <div className="flex items-center gap-3 mb-4">
          <Badge>{article.category}</Badge>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar className="h-4 w-4" />
            <span>{article.publishDate.toLocaleDateString()}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <User className="h-4 w-4" />
            <span>{article.author}</span>
          </div>
        </div>

        <h1 className="text-4xl mb-6">{article.title}</h1>
        
        <div className="prose max-w-none">
          <p className="text-lg text-muted-foreground mb-6">{article.excerpt}</p>
          <div className="text-muted-foreground whitespace-pre-line">{article.content}</div>
        </div>
      </article>
    </div>
  );
}
