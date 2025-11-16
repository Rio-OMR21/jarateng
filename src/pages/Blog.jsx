import React, { useState } from "react";
import { motion } from "framer-motion";

const initialBlogs = [
  {
    id: 1,
    title: "Why Custom Printing Matters",
    excerpt: "Discover how personalized printing can elevate your brand identity.",
    content: "Custom printing helps businesses stand out in a crowded market by offering unique branding opportunities...",
    date: "2024-01-01",
  },
  {
    id: 2,
    title: "Top 10 Printing Trends in 2024",
    excerpt: "Stay ahead of the curve with these cutting-edge printing trends.",
    content: "From eco-friendly materials to augmented reality prints, the printing industry is rapidly evolving...",
    date: "2024-02-15",
  },
];

const Blog = () => {
  const [blogs] = useState(initialBlogs);
  const [selectedBlog, setSelectedBlog] = useState(null);
  const [comments, setComments] = useState({});
  const [newComment, setNewComment] = useState("");

  const handleReadMore = (blog) => setSelectedBlog(blog);
  const handleBackToList = () => setSelectedBlog(null);

  const handleCommentChange = (e) => setNewComment(e.target.value);

  const handleAddComment = () => {
    if (newComment.trim() === "") return;

    const updatedComments = {
      ...comments,
      [selectedBlog.id]: [...(comments[selectedBlog.id] || []), newComment],
    };

    setComments(updatedComments);
    setNewComment("");
  };

  return (
    <div className="min-h-screen text-white">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="py-16 text-center"
      >
        <h1 className="text-5xl font-bold text-yellow-400">Our Blog</h1>
        <p className="mt-4 text-xl">
          Stay informed with the latest trends and tips in the printing industry.
        </p>
      </motion.div>

      <div className="max-w-6xl px-4 mx-auto">
        {!selectedBlog && (
          <div className="grid gap-8 md:grid-cols-2">
            {blogs.map((blog) => (
              <motion.div
                key={blog.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="p-6 bg-gray-800 rounded-md shadow-md"
              >
                <h2 className="text-2xl font-bold text-yellow-400">{blog.title}</h2>
                <p className="mt-2 text-sm text-gray-400">{blog.date}</p>
                <p className="mt-4">{blog.excerpt}</p>
                <button
                  onClick={() => handleReadMore(blog)}
                  className="px-4 py-2 mt-4 text-gray-900 bg-yellow-400 rounded-md hover:bg-yellow-500"
                >
                  Read More
                </button>
              </motion.div>
            ))}
          </div>
        )}

        {selectedBlog && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="p-6 bg-gray-800 rounded-md shadow-md"
          >
            <h2 className="text-3xl font-bold text-yellow-400">{selectedBlog.title}</h2>
            <p className="mt-2 text-sm text-gray-400">{selectedBlog.date}</p>
            <p className="mt-6">{selectedBlog.content}</p>

            {/* Comments Section */}
            <div className="mt-8">
              <h3 className="text-2xl font-bold text-yellow-400">Comments</h3>
              <div className="mt-4">
                {(comments[selectedBlog.id] || []).map((comment, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="p-4 mb-4 bg-gray-700 rounded-md"
                  >
                    <p>{comment}</p>
                  </motion.div>
                ))}
              </div>
              <textarea
                value={newComment}
                onChange={handleCommentChange}
                placeholder="Add your comment here..."
                className="w-full p-3 mt-4 text-white bg-gray-700 rounded-md focus:outline-none"
              />
              <button
                onClick={handleAddComment}
                className="px-4 py-2 mt-4 text-gray-900 bg-yellow-400 rounded-md hover:bg-yellow-500"
              >
                Post Comment
              </button>
            </div>

            <button
              onClick={handleBackToList}
              className="px-4 py-2 mt-8 text-white bg-gray-600 rounded-md hover:bg-gray-700"
            >
              Back to Blog List
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Blog;
