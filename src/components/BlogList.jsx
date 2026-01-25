import React from "react";
import { Link } from "react-router-dom";

const blogData = [
  {
    id: 1,
    type: "image",
    imgUrl: "data:image/jpeg;base64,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",
    title: "The Future of Electric Cars",
    author: "John Doe",
    date: "Aug 23, 2025",
    time: "5 min read",
    description:
      "Electric cars are transforming the automotive industry. Let's explore how EVs are changing transportation forever...",
  },
  {
    id: 2,
    type: "video",
    videoUrl: "https://www.youtube.com/embed/Zl3YSPilT-w",
    title: "Self-Driving Cars Explained",
    author: "Jane Smith",
    date: "Aug 20, 2025",
    time: "7 min watch",
    description:
      "How do self-driving cars actually work? Here’s a breakdown of the technology behind autonomous driving systems.",
  },
  {
    id: 3,
    type: "image",
    imgUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3J8VpzvFCzUFwvH2LEqHQrx-fyv1VD8PntA&s",
    title: "Top 10 Road Trips with UrbanRide",
    author: "Samir Rijal",
    date: "Aug 18, 2025",
    time: "4 min read",
    description:
      "Planning your next adventure? Here are the top 10 most breathtaking road trips you can enjoy with UrbanRide.",
  },
];

const BlogList = () => {
  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-extrabold text-gray-900 text-center mb-10">
          Latest Blogs
        </h2>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {blogData.map((item) => (
            <BlogItem key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
};

const BlogItem = ({ item }) => {
  const { id, type, imgUrl, videoUrl, title, author, date, description, time } =
    item;

  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition transform hover:-translate-y-1 overflow-hidden">
      {type === "image" && (
        <img src={imgUrl} alt={title} className="w-full h-52 object-cover" />
      )}
      {type === "video" && (
        <div className="w-full h-52">
          <iframe
            src={videoUrl}
            title={title}
            className="w-full h-full object-cover"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
      )}

      <div className="p-5 flex flex-col justify-between h-full">
        <Link
          to={`/blogs/${id}`}
          className="text-xl font-bold text-gray-900 hover:text-red-500 line-clamp-2"
        >
          {title}
        </Link>

        <p className="mt-3 text-gray-600 text-sm line-clamp-3">
          {description.length > 100 ? description.substr(0, 100) + "..." : description}
        </p>

        <Link
          to={`/blogs/${id}`}
          className="mt-3 inline-block text-red-500 font-semibold hover:underline"
        >
          Read More →
        </Link>

        <div className="mt-4 pt-4 border-t flex items-center justify-between text-gray-500 text-sm">
          <span className="flex items-center gap-2">
            <i className="ri-user-line"></i> {author}
          </span>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-2">
              <i className="ri-calendar-line"></i> {date}
            </span>
            <span className="flex items-center gap-2">
              <i className="ri-time-line"></i> {time}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogList;
