export interface MediaItem {
    id: number;
    title: string;
    description: string;
    image: string;
    category: string;
}

const categories = [
    "Analytics",
    "Finance",
    "Security",
    "Reports",
    "AI",
    "Operations",
];

export const mediaItems: MediaItem[] = Array.from(
    { length: 5000 },
    (_, index) => ({
        id: index + 1,

        title: `Enterprise Media ${index + 1}`,

        description:
            "Heavy virtualization testing content for enterprise applications.",

        image: `https://picsum.photos/seed/${index}/400/250`,

        category:
            categories[index % categories.length],
    })
);