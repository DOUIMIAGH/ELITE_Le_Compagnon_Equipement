interface StarsProps {
    rating: number;
    count: number;
}

export function Stars({ rating, count }: StarsProps) {
    const absRating = Number.parseInt('' + rating) || 0;
    return (
        <div className="flex items-center mt-2 text-sm text-gray-600">
            <div className="flex text-yellow-400">
                {Array(absRating).fill('★').join('')}
                {Array(5 - absRating).fill('☆').join('')}
            </div>
            <span className="ml-2">({count})</span>
        </div>
    );
}
