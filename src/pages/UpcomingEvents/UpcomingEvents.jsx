import axios from "axios";
import {useEffect, useState} from "react";
import {FiCalendar, FiMapPin, FiUsers, FiTag, FiUser} from "react-icons/fi";
import {Link} from "react-router";
import Spinner from "../../components/Spinner";
import {FaSearch} from "react-icons/fa";

const UpcomingEvents = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [loading, setLoading] = useState(false);
  const [filteredData, setFilteredData] = useState([]);
  const [searchText, setSearchText] = useState("");
  useEffect(() => {
    if (searchText.length > 0) {
      setLoading(true);
      axios
        .get(`${import.meta.env.VITE_apiURL}/events?search=${searchText}`)
        .then((res) => {
          setFilteredData(res.data);
          setLoading(false);
        });
    } else {
      setLoading(true);
      axios.get(`${import.meta.env.VITE_apiURL}/events`).then((res) => {
        setFilteredData(res.data);
        setLoading(false);
      });
    }
    setLoading(false);
  }, [searchText]);
  useEffect(() => {
    if (selectedCategory) {
      setLoading(true);
      axios
        .get(
          `${import.meta.env.VITE_apiURL}/events?category=${selectedCategory}`
        )
        .then((res) => {
          setFilteredData(res.data);
          setLoading(false);
        });
    }
  }, [selectedCategory]);
  if (loading) {
    return <Spinner />;
  }
  return (
    <div className="min-h-screen bg-base-100 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl text-base-content mb-4 font-bold font-heading">
            Upcoming Events
          </h1>
          <p className="text-lg text-base-content/70 max-w-2xl mx-auto">
            Discover amazing events happening near you. Join thousands of others
            in unforgettable experiences.
          </p>
          <div className="stats shadow mt-6">
            <div className="stat">
              <div className="stat-title">Total Events</div>
              <div className="stat-value text-primary">
                {filteredData.length}
              </div>
              <div className="stat-desc">Upcoming events available</div>
            </div>
          </div>
        </div>
        <div className="flex flex-col md:flex-row md:items-end gap-4 mb-8">
          {/* Search Input */}
          <div className="form-control w-full md:flex-1">
            <label className="label">
              <span className="label-text font-semibold">Search</span>
            </label>
            <div className="relative">
              <input
                type="text"
                placeholder="Search events..."
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                className="input input-bordered w-full pr-10"
              />
              <FaSearch className="absolute right-3 top-1/2 -translate-y-1/2 text-base-content/60" />
            </div>
          </div>

          {/* Category Filter */}
          <div className="form-control w-full md:w-72">
            <label className="label">
              <span className="label-text font-semibold">Category</span>
            </label>
            <select
              className="select select-bordered w-full"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              <option value="all">All</option>
              <option value="cleanup">Cleanup</option>
              <option value="plantation">Plantation</option>
              <option value="donation">Donation</option>
              <option value="healthcare">Healthcare</option>
              <option value="food">Food Donation</option>
              <option value="education">Education</option>
              <option value="awareness">Awareness</option>
            </select>
          </div>
        </div>

        {/* Events Grid */}
        {filteredData.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">📅</div>
            <h3 className="text-2xl font-bold text-base-content mb-2">
              No events found
            </h3>
            <p className="text-base-content/70">
              No events match your selection right now. Please try a different
              category.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredData.map((event) => (
              <div
                key={event._id}
                className="card bg-base-100 shadow-xl hover:shadow-2xl transition-all duration-300 border border-base-200"
              >
                {/* Event Thumbnail */}
                <figure className="relative">
                  <img
                    src={event.thumbnailUrl || ""}
                    alt={event.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-4 left-4"></div>
                  <div className="absolute top-4 right-4">
                    <div className="badge badge-neutral badge-lg">
                      <FiTag className="w-3 h-3 mr-1" />
                      {event.eventType}
                    </div>
                  </div>
                </figure>

                <div className="card-body p-4">
                  {/* Event Title */}
                  <h2 className="card-title text-lg line-clamp-2 mb-2 font-bold font-heading">
                    {event.title}
                  </h2>

                  {/* Event Description */}
                  <p className="text-sm text-base-content/70 line-clamp-2 mb-3">
                    {event.description}
                  </p>

                  {/* Event Details */}
                  <div className="space-y-2 mb-4">
                    {/* Date and Time */}
                    <div className="flex items-center gap-2 text-sm">
                      <FiCalendar className="w-4 h-4 text-primary" />
                      <span className="font-medium">{event.eventDate}</span>
                    </div>

                    {/* Location */}
                    <div className="flex items-center gap-2 text-sm">
                      <FiMapPin className="w-4 h-4 text-primary" />
                      <span className="truncate">{event.location}</span>
                    </div>

                    {/* Organizer */}
                    <div className="flex items-center gap-2 text-sm">
                      <FiUser className="w-4 h-4 text-primary" />
                      <span className="truncate">Organizer: {event.email}</span>
                    </div>

                    {/* Attendees */}
                    <div className="flex items-center gap-2 text-sm">
                      <FiUsers className="w-4 h-4 text-primary" />
                      <span>{event.participant} Participate</span>
                    </div>
                  </div>

                  {/* View Event Button */}
                  <div className="card-actions justify-end">
                    <Link
                      to={`/view-event/${event._id}`}
                      className="btn btn-primary text-white rounded-full w-full"
                    >
                      View Event
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default UpcomingEvents;
