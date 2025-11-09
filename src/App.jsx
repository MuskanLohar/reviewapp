import { useState } from "react";

function App() {
  const [name, setName] = useState("");
  const [rating, setRating] = useState("");
  const [review, setReview] = useState("");
  const [reviews, setReviews] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [darkMode, setDarkMode] = useState(false); // 🔹 Theme state

  // 🔹 Theme toggle function
  const toggleTheme = () => {
    setDarkMode(!darkMode);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !rating || !review.trim())
      return alert("Please fill all fields");

    const newReview = { name, rating: Number(rating), review };

    if (editIndex !== null) {
      const updated = [...reviews];
      updated[editIndex] = newReview;
      setReviews(updated);
      setEditIndex(null);
    } else {
      setReviews([...reviews, newReview]);
    }

    setName("");
    setRating("");
    setReview("");
  };

  const handleDelete = (index) => {
    const filtered = reviews.filter((_, i) => i !== index);
    setReviews(filtered);
  };

  const handleEdit = (index) => {
    setEditIndex(index);
    setName(reviews[index].name);
    setRating(reviews[index].rating);
    setReview(reviews[index].review);
  };

  const totalReviews = reviews.length;
  const averageRating =
    totalReviews > 0
      ? (reviews.reduce((acc, r) => acc + r.rating, 0) / totalReviews).toFixed(1)
      : 0;

  // 🔹 Theme Classes
  const bgColor = darkMode ? "bg-gray-900" : "bg-indigo-50";
  const cardColor = darkMode ? "bg-gray-800 text-white" : "bg-white text-gray-800";
  const headerColor = darkMode ? "bg-gray-700" : "bg-indigo-500";

  return (
    <div className={`min-h-screen ${bgColor}  transition-colors duration-300`}>
      {/* Header */}
      <div
        className={`${headerColor} p-4 rounded-t-xl flex justify-between items-center transition-colors duration-300`}
      >
        <h1 className="text-2xl font-bold text-white">Feedback App</h1>
        <button
          onClick={toggleTheme}
          className="bg-green-200 text-gray-700 font-semibold py-1 px-4 rounded-md hover:bg-green-300 transition"
        >
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-6 mt-6">
        {/* Left Side */}
        <div
          className={`${cardColor} shadow-lg p-5 rounded-xl transition-colors duration-300 md:w-2/3`}
        >
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <input
              type="text"
              className="border p-2 rounded-md bg-transparent"
              placeholder="Enter your name..."
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <select
              className="border p-2 rounded-md bg-transparent"
              value={rating}
              onChange={(e) => setRating(e.target.value)}
            >
              <option value="">Select rating</option>
              {[1, 2, 3, 4, 5].map((num) => (
                <option key={num} value={num}>
                  {num}
                </option>
              ))}
            </select>

            <textarea
              className="border p-2 rounded-md h-24 bg-transparent"
              placeholder="Write your review..."
              value={review}
              onChange={(e) => setReview(e.target.value)}
            />

            <button
              type="submit"
              className="bg-indigo-400 text-white font-semibold w-32 py-2 rounded-md hover:bg-indigo-500 transition"
            >
              {editIndex !== null ? "Update" : "Submit"}
            </button>
          </form>

          <div className="border p-4 rounded-md mt-6">
            <p className="font-semibold">Total Reviews: {totalReviews}</p>
            <p className="font-semibold">Average Rating: {averageRating}</p>
          </div>
        </div>

        {/* Right Side */}
        <div className="md:w-1/3 flex flex-col gap-4">
          {reviews.map((r, i) => (
            <div
              key={i}
              className={`p-4 rounded-md flex flex-col gap-2 shadow transition-colors duration-300 ${
                darkMode ? "bg-gray-700 text-white" : "bg-indigo-100 text-gray-800"
              }`}
            >
              <h2 className="text-lg font-bold">{r.name}</h2>
              <p className="text-sm font-semibold">⭐ Rating: {r.rating}</p>
              <p>{r.review}</p>
              <div className="flex gap-2 mt-2">
                <button
                  className="bg-yellow-400 text-white py-1 px-4 rounded-md hover:bg-yellow-500 transition"
                  onClick={() => handleEdit(i)}
                >
                  Edit
                </button>
                <button
                  className="bg-red-500 text-white py-1 px-4 rounded-md hover:bg-red-600 transition"
                  onClick={() => handleDelete(i)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
