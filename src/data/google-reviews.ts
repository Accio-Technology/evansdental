import type { GoogleReview } from '@common/components/types';

const reviewModules = import.meta.glob<{ default: GoogleReview[] }>('../assets/*.json', { eager: true });
const imageModules = import.meta.glob<string>('../assets/images/*.png', {
    eager: true,
    query: '?url',
    import: 'default',
});

const reviewModule = reviewModules['../assets/google-reviews.json'];
const reviews: GoogleReview[] = Array.isArray(reviewModule?.default) ? reviewModule.default : [];
const avatarUrls = new Map(Object.entries(imageModules).map(([path, url]) => [path.split('/').pop() ?? '', url]));

function normalizeText(text: string | null): string | null {
    if (!text) return null;
    const normalized = text.replace(/<br\s*\/?>/gi, '\n').trim();
    return normalized || null;
}

export const googleReviewsForCarousel: GoogleReview[] = reviews
    .map((review): GoogleReview => {
        const imagePath = typeof review.image === 'string' ? review.image : null;
        return {
            ...review,
            reviewText: normalizeText(review.reviewText),
            image: imagePath ? avatarUrls.get(imagePath.split('/').pop() ?? '') : (review.image as GoogleReview['image']),
        };
    })
    .filter((review): review is GoogleReview => review.reviewText !== null);
