import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useToast } from "@/hooks/use-toast";
import { Star, MessageSquarePlus } from "lucide-react";
import type { Review } from "@shared/schema";

interface ReviewSectionProps {
  agentId: string;
}

function StarRating({
  rating,
  onRatingChange,
  readonly = false,
}: {
  rating: number;
  onRatingChange?: (rating: number) => void;
  readonly?: boolean;
}) {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          onClick={() => onRatingChange?.(star)}
          disabled={readonly}
          className={`${readonly ? "cursor-default" : "cursor-pointer"}`}
          data-testid={`button-star-${star}`}
        >
          <Star
            className={`h-5 w-5 ${
              star <= rating
                ? "fill-chart-4 text-chart-4"
                : "text-muted-foreground/30"
            }`}
          />
        </button>
      ))}
    </div>
  );
}

function ReviewCard({ review }: { review: Review }) {
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const formatDate = (date: Date | string) => {
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <div
      className="flex gap-4 p-4 rounded-lg bg-muted/30"
      data-testid={`review-${review.id}`}
    >
      <Avatar className="h-10 w-10 shrink-0">
        <AvatarFallback>{getInitials(review.authorName)}</AvatarFallback>
      </Avatar>
      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-center gap-2 mb-2">
          <span className="font-medium">{review.authorName}</span>
          <StarRating rating={review.rating} readonly />
          <span className="text-sm text-muted-foreground">
            {formatDate(review.createdAt)}
          </span>
        </div>
        <p className="text-muted-foreground">{review.comment}</p>
      </div>
    </div>
  );
}

function ReviewForm({
  agentId,
  onSuccess,
}: {
  agentId: string;
  onSuccess: () => void;
}) {
  const [authorName, setAuthorName] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const { toast } = useToast();

  const createReviewMutation = useMutation({
    mutationFn: async (data: { authorName: string; rating: number; comment: string }) => {
      return apiRequest("POST", `/api/agents/${agentId}/reviews`, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/agents", agentId, "reviews"] });
      setAuthorName("");
      setRating(5);
      setComment("");
      toast({
        title: "Review submitted",
        description: "Thank you for your feedback!",
      });
      onSuccess();
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to submit review. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authorName.trim() || !comment.trim()) return;
    createReviewMutation.mutate({ authorName, rating, comment });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <label className="text-sm font-medium">Your Name</label>
        <Input
          placeholder="Enter your name"
          value={authorName}
          onChange={(e) => setAuthorName(e.target.value)}
          required
          data-testid="input-review-author"
        />
      </div>
      <div className="space-y-2">
        <label className="text-sm font-medium">Rating</label>
        <StarRating rating={rating} onRatingChange={setRating} />
      </div>
      <div className="space-y-2">
        <label className="text-sm font-medium">Your Review</label>
        <Textarea
          placeholder="Share your experience with this agent..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          required
          rows={4}
          data-testid="input-review-comment"
        />
      </div>
      <Button
        type="submit"
        disabled={createReviewMutation.isPending || !authorName.trim() || !comment.trim()}
        data-testid="button-submit-review"
      >
        {createReviewMutation.isPending ? "Submitting..." : "Submit Review"}
      </Button>
    </form>
  );
}

export function ReviewSection({ agentId }: ReviewSectionProps) {
  const [showForm, setShowForm] = useState(false);

  const { data: reviews = [], isLoading } = useQuery<Review[]>({
    queryKey: ["/api/agents", agentId, "reviews"],
  });

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-8 w-48" />
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="flex gap-4 p-4 rounded-lg bg-muted/30">
            <Skeleton className="h-10 w-10 rounded-full shrink-0" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-xl font-semibold">
          Reviews ({reviews.length})
        </h2>
        <Button
          variant="outline"
          onClick={() => setShowForm(!showForm)}
          data-testid="button-write-review"
        >
          <MessageSquarePlus className="mr-2 h-4 w-4" />
          {showForm ? "Cancel" : "Write a Review"}
        </Button>
      </div>

      {showForm && (
        <Card>
          <CardHeader>
            <CardTitle>Write Your Review</CardTitle>
          </CardHeader>
          <CardContent>
            <ReviewForm agentId={agentId} onSuccess={() => setShowForm(false)} />
          </CardContent>
        </Card>
      )}

      {reviews.length === 0 ? (
        <div className="text-center py-12 text-muted-foreground">
          <MessageSquarePlus className="h-12 w-12 mx-auto mb-4 opacity-50" />
          <p>No reviews yet. Be the first to share your experience!</p>
        </div>
      ) : (
        <div className="space-y-4">
          {reviews.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>
      )}
    </div>
  );
}
