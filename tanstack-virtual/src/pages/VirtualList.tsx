import { useRef } from "react";
import { useVirtualizer } from "@tanstack/react-virtual";

import MediaCard from "../components/MediaCard";
import { mediaItems } from "../data/mockData";

const VirtualList = () => {
    const parentRef = useRef<HTMLDivElement>(null);

    const rowVirtualizer = useVirtualizer({
        count: mediaItems.length,

        getScrollElement: () => parentRef.current,

        estimateSize: () => 300,

        overscan: 5,
    });

    return (
        <div className="p-6 bg-green-50 min-h-screen">

            {/* Heading */}
            <h1 className="text-4xl font-bold text-green-700 mb-4">
                TanStack Virtual Rendering
            </h1>

            <p className="text-lg text-green-700 font-semibold mb-6">
                Only visible items are rendered dynamically
            </p>

            {/* Performance Info */}
            <div className="bg-white rounded-2xl shadow p-5 mb-6 border border-green-200">

                <p className="text-2xl font-bold text-green-700">
                    Virtual DOM Nodes:
                    {" "}
                    {rowVirtualizer.getVirtualItems().length}
                </p>

                <p className="text-gray-600 mt-2">
                    Only viewport-visible items exist in the DOM.
                </p>

                <p className="text-gray-600">
                    This improves rendering performance and memory usage.
                </p>
            </div>

            {/* IMPORTANT:
          Fixed height container
          Virtualization viewport
      */}
            <div
                ref={parentRef}
                className="h-[800px] overflow-auto rounded-2xl border-4 border-green-500 bg-white"
            >
                <div
                    style={{
                        height: `${rowVirtualizer.getTotalSize()}px`,
                        position: "relative",
                    }}
                >
                    {rowVirtualizer
                        .getVirtualItems()
                        .map((virtualRow) => {
                            const item =
                                mediaItems[virtualRow.index];

                            return (
                                <div
                                    key={item.id}
                                    style={{
                                        position: "absolute",
                                        top: 0,
                                        left: 0,
                                        width: "100%",
                                        transform: `translateY(${virtualRow.start}px)`,
                                    }}
                                    className="p-2"
                                >
                                    <MediaCard item={item} />
                                </div>
                            );
                        })}
                </div>
            </div>
        </div>
    );
};

export default VirtualList;