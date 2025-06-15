import {useState, useMemo} from "react";
import {
  FiCalendar,
  FiMapPin,
  FiUsers,
  FiClock,
  FiTag,
  FiUser,
  FiDollarSign,
} from "react-icons/fi";
import {useLoaderData} from "react-router";

const UpcomingEvents = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedEventType, setSelectedEventType] = useState("All");
  const eventsData = useLoaderData();

  return (
    <div className="min-h-screen bg-base-100 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-base-content mb-4">
            Upcoming Events
          </h1>
          <p className="text-lg text-base-content/70 max-w-2xl mx-auto">
            Discover amazing events happening near you. Join thousands of others
            in unforgettable experiences.
          </p>
          <div className="stats shadow mt-6">
            <div className="stat">
              <div className="stat-title">Total Events</div>
              <div className="stat-value text-primary">{eventsData.length}</div>
              <div className="stat-desc">Upcoming events available</div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-4 mb-8 justify-center">
          <div className="form-control">
            <label className="label">
              <span className="label-text font-semibold">Category</span>
            </label>
            <select
              className="select select-bordered w-full max-w-xs"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              <option value="All">All</option>
            </select>
          </div>

        
        </div>

        {/* Events Grid */}
        {eventsData.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">📅</div>
            <h3 className="text-2xl font-bold text-base-content mb-2">
              No upcoming events found
            </h3>
            <p className="text-base-content/70">
              Try adjusting your filters or check back later for new events.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {eventsData.map((event) => (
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
                  <div className="absolute top-4 left-4">
                    
                  </div>
                  <div className="absolute top-4 right-4">
                    <div className="badge badge-neutral badge-lg">
                      <FiTag className="w-3 h-3 mr-1" />
                      {event.eventType}
                    </div>
                  </div>
                </figure>

                <div className="card-body p-4">
                  {/* Event Title */}
                  <h2 className="card-title text-lg font-bold line-clamp-2 mb-2">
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
                      <span className="font-medium">
                       {event.eventDate}
                      </span>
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
                      <span>
                        {event.attendees}/{event.maxAttendees} attending
                      </span>
                    </div>

                    
                  </div>

                  {/* Progress Bar for Attendance */}
                  <div className="mb-4">
                    <div className="flex justify-between text-xs mb-1">
                      <span>Attendance</span>
                      <span>
                        10
                      </span>
                    </div>
                    <progress className="progress  w-full" value="10" max="500"></progress>
                    
                  </div>

                  {/* View Event Button */}
                  <div className="card-actions justify-end">
                    <button className="btn btn-primary text-white rounded-full w-full">
                      View Event
                    </button>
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
