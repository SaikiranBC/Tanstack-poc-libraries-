import MediaCard from "../components/MediaCard";
import { mediaItems } from "../data/mockData";

const NormalList = () => {
    return (
        <div className="p-6 bg-red-50 min-h-screen">

            {/* Heading */}
            <h1 className="text-4xl font-bold text-red-600 mb-4">
                Normal List Rendering
            </h1>

            <p className="text-lg text-red-500 font-semibold mb-6">
                Rendering ALL items into the DOM
            </p>

            {/* Performance Info */}
            <div className="bg-white rounded-2xl shadow p-5 mb-6 border border-red-200">

                <p className="text-2xl font-bold text-red-600">
                    DOM Nodes Rendered:
                    {" "}
                    {mediaItems.length}
                </p>

                <p className="text-gray-600 mt-2">
                    All list items are mounted immediately.
                </p>

                <p className="text-gray-600">
                    This increases memory usage and rendering cost.
                </p>
            </div>

            {}
            <div className="space-y-5">
                {mediaItems.map((item) => (
                    <MediaCard
                        key={item.id}
                        item={item}
                    />
                ))}
            </div>
        </div>
    );
};

export default NormalList;