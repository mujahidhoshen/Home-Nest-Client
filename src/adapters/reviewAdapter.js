// Review API helpers
export const ReviewAdapter = {
  toFormData(review) {
    return {
      rating: Number(review.rating),
      comment: review.comment.trim(),
      propertyId: review.propertyId,
      reviewerEmail: review.reviewerEmail,
      reviewerName: review.reviewerName
    };
  },

  toDisplay(review) {
    return {
      ...review,
      createdDate: new Date(review.createdAt).toLocaleDateString(),
      rating: Math.max(1, Math.min(5, Number(review.rating)))
    };
  },

  isValid(review) {
    return (
      review.rating >= 1 &&
      review.rating <= 5 &&
      review.comment &&
      review.comment.trim().length >= 10
    );
  }
};
