import type { MediaItem } from "../data/mockData";

interface Props {
    item: MediaItem;
}

const MediaCard = ({ item }: Props) => {
    return (
        <div className="p-6 bg-white border border-gray-200 rounded-3xl">

            <div className="flex gap-6">

                {/* Image */}
                <img
                    src={item.image}
                    alt={item.title}
                    className="w-72 h-44 object-cover rounded-2xl"
                />

                {/* Content */}
                <div className="flex-1 flex flex-col justify-between">

                    {/* Top */}
                    <div>
                        <div className="flex items-center justify-between mb-4">

                            <span className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold">
                                {item.category}
                            </span>

                            <span className="text-gray-400 font-medium">
                                #{item.id}
                            </span>
                        </div>

                        {/* Title */}
                        <h2 className="text-4xl font-bold text-black mb-4">
                            {item.title}
                        </h2>

                        {/* Description */}
                        <p className="text-gray-600 text-lg leading-relaxed max-w-4xl">
                            {item.description}
                        </p>
                    </div>

                    {/* Buttons */}
                    <div className="flex gap-4 mt-8">

                        <button className="px-6 py-3 bg-black text-white rounded-2xl font-medium">
                            Open
                        </button>

                        <button className="px-6 py-3 border border-black rounded-2xl font-medium">
                            Analytics
                        </button>

                        <button className="px-6 py-3 border border-black rounded-2xl font-medium">
                            Dashboard
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MediaCard;