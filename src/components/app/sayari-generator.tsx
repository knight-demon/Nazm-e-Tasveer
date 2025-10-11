'use client';

import { useState, useRef, ChangeEvent } from 'react';
import Image from 'next/image';
import { UploadCloud, Edit, Share2, Save, X, Loader2, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { generateSayariAction } from '@/app/actions';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Skeleton } from '@/components/ui/skeleton';

export function SayariGenerator() {
  const [imagePreview, setImagePreview] = useState<string | null>(PlaceHolderImages[0]?.imageUrl || null);
  const [sayari, setSayari] = useState<string | null>(null);
  const [editedSayari, setEditedSayari] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleGenerate = async (imageDataUri: string) => {
    setSayari(null);
    setError(null);
    setIsEditing(false);
    setIsLoading(true);

    try {
      const result = await generateSayariAction(imageDataUri);
      if (result.error) {
        throw new Error(result.error);
      }
      if (result.sayari) {
        setSayari(result.sayari);
        setEditedSayari(result.sayari);
      } else {
        throw new Error('AI returned an empty response.');
      }
    } catch (e: any) {
      const errorMessage = e.message || 'An unexpected error occurred.';
      setError(errorMessage);
      toast({
        variant: 'destructive',
        title: 'Generation Failed',
        description: errorMessage,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = async () => {
      const imageDataUri = reader.result as string;
      setImagePreview(imageDataUri);
      await handleGenerate(imageDataUri);
    };
    reader.readAsDataURL(file);
  };

  const handleRecreate = async () => {
    if (!imagePreview) return;
    await handleGenerate(imagePreview);
  };

  const handleShare = async () => {
    const textToShare = sayari || '';
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Nazm-e-Tasveer',
          text: textToShare,
        });
      } catch (error) {
        console.error('Error sharing:', error);
      }
    } else {
      navigator.clipboard.writeText(textToShare).then(() => {
        toast({
          title: 'Copied to clipboard!',
          description: 'Sayari has been copied.',
        });
      });
    }
  };
  
  const handleSave = () => {
    setSayari(editedSayari);
    setIsEditing(false);
    toast({
        title: "Saved!",
        description: "Your changes have been saved.",
    });
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
      <Card className="w-full md:sticky top-24 shadow-lg">
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Your Inspiration</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="aspect-[4/3] relative rounded-lg overflow-hidden bg-muted flex items-center justify-center border">
            {imagePreview ? (
              <Image
                src={imagePreview}
                alt="Uploaded inspiration"
                fill
                className="object-cover transition-opacity duration-300"
                data-ai-hint={!sayari ? PlaceHolderImages[0]?.imageHint : 'user uploaded'}
              />
            ) : (
                <div className="text-center text-muted-foreground p-4">
                    <UploadCloud className="mx-auto h-12 w-12" />
                    <p className="mt-2 font-body">Upload an image to begin</p>
                </div>
            )}
          </div>
        </CardContent>
        <CardFooter>
          <Button onClick={() => fileInputRef.current?.click()} className="w-full" variant="outline" disabled={isLoading}>
            {isLoading && imagePreview ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <UploadCloud className="mr-2 h-4 w-4" />}
            {isLoading && imagePreview ? 'Generating...' : 'Upload New Image'}
          </Button>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            className="hidden"
            accept="image/*"
            disabled={isLoading}
          />
        </CardFooter>
      </Card>

      <div className="w-full">
        <Card className="min-h-[30rem] shadow-lg flex flex-col">
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Generated Sayari</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 flex-1">
            {isLoading && (
              <div className="space-y-3 pt-4">
                <Skeleton className="h-5 w-full" />
                <Skeleton className="h-5 w-5/6" />
                <Skeleton className="h-5 w-full" />
                <Skeleton className="h-5 w-3/4" />
              </div>
            )}
            {error && !isLoading && (
              <Alert variant="destructive">
                <AlertTitle>Error Generating Sayari</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            {!isLoading && !error && sayari && (
                <div className="space-y-4 animate-in fade-in duration-500">
                    {isEditing ? (
                         <Textarea 
                            value={editedSayari}
                            onChange={(e) => setEditedSayari(e.target.value)}
                            className="min-h-[12rem] text-lg font-body leading-relaxed bg-transparent border-2 border-accent/30 focus-visible:ring-accent focus-visible:border-accent"
                            autoFocus
                          />
                    ) : (
                        <blockquote className="text-xl font-body leading-loose whitespace-pre-wrap border-l-4 border-primary pl-6 py-4 bg-primary/5 rounded-r-md">
                            {sayari}
                        </blockquote>
                    )}
                </div>
            )}
            {!isLoading && !sayari && !error && (
                <div className="flex items-center justify-center h-full min-h-48 text-center">
                    <p className="text-muted-foreground font-body">Upload an image and your AI-generated sayari will appear here.</p>
                </div>
            )}
          </CardContent>
          {sayari && !isLoading && !error && (
            <CardFooter className="flex justify-end gap-2 mt-auto border-t pt-6">
              {isEditing ? (
                <>
                  <Button variant="ghost" onClick={() => {setIsEditing(false); setEditedSayari(sayari);}}>
                      <X className="mr-2 h-4 w-4" /> Cancel
                  </Button>
                  <Button onClick={handleSave} className="bg-accent hover:bg-accent/90">
                      <Save className="mr-2 h-4 w-4" /> Save Changes
                  </Button>
                </>
              ) : (
                <>
                  <Button variant="outline" onClick={handleRecreate} disabled={isLoading}>
                    <RefreshCw className="mr-2 h-4 w-4" /> Recreate
                  </Button>
                  <Button variant="outline" onClick={() => setIsEditing(true)}>
                    <Edit className="mr-2 h-4 w-4" /> Edit
                  </Button>
                  <Button onClick={handleShare} className="bg-accent hover:bg-accent/90">
                    <Share2 className="mr-2 h-4 w-4" /> Share
                  </Button>
                </>
              )}
            </CardFooter>
          )}
        </Card>
      </div>
    </div>
  );
}
