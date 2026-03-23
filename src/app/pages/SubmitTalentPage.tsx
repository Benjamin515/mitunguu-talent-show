import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Upload, Check, AlertCircle, FileImage, FileVideo, FileAudio } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Checkbox } from '../components/ui/checkbox';
import { Alert, AlertDescription } from '../components/ui/alert';
import { getAllCategories } from '../data/categories';
import { toast } from 'sonner';

export default function SubmitTalentPage() {
  const navigate = useNavigate();
  const [formStep, setFormStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    location: '',
    email: '',
    phone: '',
    category: '',
    bio: '',
    talentDescription: '',
    facebook: '',
    instagram: '',
    twitter: '',
    parentName: '',
    parentEmail: '',
    parentPhone: '',
    agreedToTerms: false,
    parentalConsent: false
  });

  const categories = getAllCategories();
  const selectedCategory = categories.find(c => c.id === formData.category);
  const requiresParentalConsent = selectedCategory?.requiresParentalConsent || (formData.age && parseInt(formData.age) < 18);

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.agreedToTerms) {
      toast.error('Please agree to the terms and conditions');
      return;
    }

    if (requiresParentalConsent && !formData.parentalConsent) {
      toast.error('Parental consent is required for contestants under 18');
      return;
    }

    // Simulate form submission
    toast.success('Application submitted successfully!', {
      description: 'We will review your submission and contact you soon.'
    });

    setTimeout(() => {
      navigate('/contestants');
    }, 2000);
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl mb-4">Submit Your Talent</h1>
        <p className="text-lg text-muted-foreground">
          Join Mitunguu Talent Show 2026 and showcase your exceptional talent to Meru County and beyond
        </p>
      </div>

      {/* Progress Steps */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          {[1, 2, 3].map(step => (
            <div key={step} className="flex items-center flex-1">
              <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                formStep >= step ? 'bg-primary border-primary text-primary-foreground' : 'border-gray-300 text-gray-300'
              }`}>
                {formStep > step ? <Check className="h-5 w-5" /> : step}
              </div>
              {step < 3 && (
                <div className={`flex-1 h-0.5 mx-2 ${
                  formStep > step ? 'bg-primary' : 'bg-gray-300'
                }`} />
              )}
            </div>
          ))}
        </div>
        <div className="flex justify-between mt-2">
          <span className="text-sm text-muted-foreground">Personal Info</span>
          <span className="text-sm text-muted-foreground">Talent Details</span>
          <span className="text-sm text-muted-foreground">Media & Consent</span>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        {/* Step 1: Personal Information */}
        {formStep === 1 && (
          <Card>
            <CardHeader>
              <CardTitle>Personal Information</CardTitle>
              <CardDescription>Tell us about yourself</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Full Name *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="age">Age *</Label>
                  <Input
                    id="age"
                    type="number"
                    min="5"
                    max="100"
                    value={formData.age}
                    onChange={(e) => handleInputChange('age', e.target.value)}
                    required
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="location">Location *</Label>
                <Input
                  id="location"
                  placeholder="e.g., Mitunguu, Meru County"
                  value={formData.location}
                  onChange={(e) => handleInputChange('location', e.target.value)}
                  required
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="email">Email Address *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="phone">Phone Number *</Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+254..."
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    required
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="bio">Bio *</Label>
                <Textarea
                  id="bio"
                  placeholder="Tell us about yourself in 2-3 sentences..."
                  value={formData.bio}
                  onChange={(e) => handleInputChange('bio', e.target.value)}
                  rows={4}
                  required
                />
              </div>

              <Button type="button" onClick={() => setFormStep(2)} className="w-full">
                Continue to Talent Details
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Step 2: Talent Details */}
        {formStep === 2 && (
          <Card>
            <CardHeader>
              <CardTitle>Talent Details</CardTitle>
              <CardDescription>Tell us about your talent</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="category">Talent Category *</Label>
                <Select value={formData.category} onValueChange={(value) => handleInputChange('category', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select your category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map(cat => (
                      <SelectItem key={cat.id} value={cat.id}>
                        {cat.name} {cat.isMainCategory && '(Main Category)'}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {selectedCategory && (
                <Alert>
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>
                    <strong>{selectedCategory.name}:</strong> {selectedCategory.description}
                    {selectedCategory.ageRequirement && (
                      <p className="mt-2 text-sm">Age Requirement: {selectedCategory.ageRequirement}</p>
                    )}
                  </AlertDescription>
                </Alert>
              )}

              <div>
                <Label htmlFor="talentDescription">Talent Description *</Label>
                <Textarea
                  id="talentDescription"
                  placeholder="Describe your talent, experience, and what makes you unique..."
                  value={formData.talentDescription}
                  onChange={(e) => handleInputChange('talentDescription', e.target.value)}
                  rows={5}
                  required
                />
              </div>

              <div className="space-y-3">
                <Label>Social Media Links (Optional)</Label>
                <div className="space-y-2">
                  <Input
                    placeholder="Facebook URL"
                    value={formData.facebook}
                    onChange={(e) => handleInputChange('facebook', e.target.value)}
                  />
                  <Input
                    placeholder="Instagram URL"
                    value={formData.instagram}
                    onChange={(e) => handleInputChange('instagram', e.target.value)}
                  />
                  <Input
                    placeholder="Twitter URL"
                    value={formData.twitter}
                    onChange={(e) => handleInputChange('twitter', e.target.value)}
                  />
                </div>
              </div>

              <div className="flex gap-3">
                <Button type="button" variant="outline" onClick={() => setFormStep(1)} className="flex-1">
                  Back
                </Button>
                <Button type="button" onClick={() => setFormStep(3)} className="flex-1">
                  Continue to Media Upload
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 3: Media & Consent */}
        {formStep === 3 && (
          <Card>
            <CardHeader>
              <CardTitle>Media Upload & Consent</CardTitle>
              <CardDescription>Upload your talent showcase and provide consent</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label>Upload Media Files</Label>
                <p className="text-sm text-muted-foreground mb-3">
                  Upload photos, videos, or audio that showcase your talent. Files will be used for judging and promotion.
                </p>
                
                <div className="space-y-3">
                  <div className="border-2 border-dashed rounded-lg p-6 text-center hover:border-primary transition-colors cursor-pointer">
                    <FileImage className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                    <p className="text-sm font-medium">Upload Photos</p>
                    <p className="text-xs text-muted-foreground">PNG, JPG up to 10MB each</p>
                  </div>
                  
                  <div className="border-2 border-dashed rounded-lg p-6 text-center hover:border-primary transition-colors cursor-pointer">
                    <FileVideo className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                    <p className="text-sm font-medium">Upload Videos</p>
                    <p className="text-xs text-muted-foreground">MP4, MOV up to 100MB each</p>
                  </div>
                  
                  <div className="border-2 border-dashed rounded-lg p-6 text-center hover:border-primary transition-colors cursor-pointer">
                    <FileAudio className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                    <p className="text-sm font-medium">Upload Audio</p>
                    <p className="text-xs text-muted-foreground">MP3, WAV up to 20MB each</p>
                  </div>
                </div>
              </div>

              {requiresParentalConsent && (
                <div className="border rounded-lg p-4 bg-amber-50">
                  <h4 className="font-medium mb-3">Parental Consent Required</h4>
                  <div className="space-y-3">
                    <div>
                      <Label htmlFor="parentName">Parent/Guardian Name *</Label>
                      <Input
                        id="parentName"
                        value={formData.parentName}
                        onChange={(e) => handleInputChange('parentName', e.target.value)}
                        required={requiresParentalConsent}
                      />
                    </div>
                    <div className="grid md:grid-cols-2 gap-3">
                      <div>
                        <Label htmlFor="parentEmail">Parent/Guardian Email *</Label>
                        <Input
                          id="parentEmail"
                          type="email"
                          value={formData.parentEmail}
                          onChange={(e) => handleInputChange('parentEmail', e.target.value)}
                          required={requiresParentalConsent}
                        />
                      </div>
                      <div>
                        <Label htmlFor="parentPhone">Parent/Guardian Phone *</Label>
                        <Input
                          id="parentPhone"
                          type="tel"
                          value={formData.parentPhone}
                          onChange={(e) => handleInputChange('parentPhone', e.target.value)}
                          required={requiresParentalConsent}
                        />
                      </div>
                    </div>
                    <div className="flex items-start space-x-2">
                      <Checkbox
                        id="parentalConsent"
                        checked={formData.parentalConsent}
                        onCheckedChange={(checked) => handleInputChange('parentalConsent', checked)}
                      />
                      <label htmlFor="parentalConsent" className="text-sm cursor-pointer">
                        I, as the parent/guardian, give consent for the contestant to participate in Mitunguu Talent Show 2026
                      </label>
                    </div>
                  </div>
                </div>
              )}

              <div className="border rounded-lg p-4">
                <div className="flex items-start space-x-2">
                  <Checkbox
                    id="agreedToTerms"
                    checked={formData.agreedToTerms}
                    onCheckedChange={(checked) => handleInputChange('agreedToTerms', checked)}
                  />
                  <label htmlFor="agreedToTerms" className="text-sm cursor-pointer">
                    I agree to the <a href="/terms" className="text-primary hover:underline">Terms & Conditions</a> and{' '}
                    <a href="/privacy" className="text-primary hover:underline">Privacy Policy</a>. I confirm that all submitted 
                    materials are original or properly licensed, and I grant Mitunguu Talent Show the right to use my 
                    submissions for promotional purposes.
                  </label>
                </div>
              </div>

              <div className="flex gap-3">
                <Button type="button" variant="outline" onClick={() => setFormStep(2)} className="flex-1">
                  Back
                </Button>
                <Button type="submit" className="flex-1">
                  <Upload className="mr-2 h-4 w-4" />
                  Submit Application
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </form>

      {/* Help Card */}
      <Card className="mt-8">
        <CardHeader>
          <CardTitle>Need Help?</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground mb-4">
            If you encounter any issues or have questions about the submission process, please contact us:
          </p>
          <div className="space-y-2 text-sm">
            <p>📧 Email: submissions@mitunguutalent.com</p>
            <p>📱 Phone: +254 700 000 000</p>
            <p>⏰ Support Hours: Monday - Friday, 9:00 AM - 5:00 PM EAT</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
