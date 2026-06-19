"use client";

const DestinationPage = () => {
  const onSubmit = async (e) => {
    e.preventDefault();
    const formdata = new FormData(e.currentTarget);
    const destination = Object.fromEntries(formdata.entries());
    console.log(destination);
    const res = await fetch("http://localhost:5000/destination", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(destination),
    });
    const data = await res.json();
    console.log(data);
  };

  return (
    <div className="">
      <h1 className="text-4xl">Add New Travel Package</h1>
      <div className="flex justify-center items-center my-6">
        <div className="card w-full max-w-2xl bg-white shadow-md rounded-2xl mx-auto">
          <div className="card-body p-8">
            <form onSubmit={onSubmit} className="space-y-5">
              {/* Destination Name */}
              <div className="form-control w-full">
                <label className="label">
                  <span className="label-text font-semibold text-gray-800">
                    Destination Name
                  </span>
                </label>
                <input
                  type="text"
                  name="destinationName"
                  placeholder="Bali Paradise"
                  className="input input-bordered w-full bg-gray-50 focus:bg-white"
                />
              </div>

              {/* Country & Category */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="form-control w-full">
                  <label className="label">
                    <span className="label-text font-semibold text-gray-800">
                      Country
                    </span>
                  </label>
                  <input
                    type="text"
                    name="country"
                    placeholder="Indonesia"
                    className="input input-bordered w-full bg-gray-50 focus:bg-white"
                  />
                </div>

                <div className="form-control w-full">
                  <label className="label">
                    <span className="label-text font-semibold text-gray-800">
                      Category
                    </span>
                  </label>
                  <select
                    name="category"
                    className="select select-bordered w-full bg-gray-50 focus:bg-white"
                  >
                    <option value="" disabled>
                      Beach
                    </option>
                    <option value="Beach">Beach</option>
                    <option value="Mountain">Mountain</option>
                    <option value="City Tour">City Tour</option>
                    <option value="Adventure">Adventure</option>
                    <option value="Cultural">Cultural</option>
                    <option value="Cruise">Cruise</option>
                  </select>
                </div>
              </div>

              {/* Price & Duration */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="form-control w-full">
                  <label className="label">
                    <span className="label-text font-semibold text-gray-800">
                      Price (USD)
                    </span>
                  </label>
                  <input
                    type="number"
                    name="price"
                    placeholder="e.g., 1299"
                    className="input input-bordered w-full bg-gray-50 focus:bg-white"
                  />
                </div>

                <div className="form-control w-full">
                  <label className="label">
                    <span className="label-text font-semibold text-gray-800">
                      Duration
                    </span>
                  </label>
                  <input
                    type="text"
                    name="duration"
                    placeholder="e.g., 7 Days/6 Nights"
                    className="input input-bordered w-full bg-gray-50 focus:bg-white"
                  />
                </div>
              </div>

              {/* Departure Date */}
              <div className="form-control w-full">
                <label className="label">
                  <span className="label-text font-semibold text-gray-800">
                    Departure Date
                  </span>
                </label>
                <input
                  type="date"
                  name="departureDate"
                  className="input input-bordered w-full bg-gray-50 focus:bg-white"
                />
              </div>

              {/* Image URL */}
              <div className="form-control w-full">
                <label className="label">
                  <span className="label-text font-semibold text-gray-800">
                    Image URL
                  </span>
                </label>
                <input
                  type="text"
                  name="imageUrl"
                  placeholder="https://example.com/image.jpg"
                  className="input input-bordered w-full bg-gray-50 focus:bg-white"
                />
              </div>

              {/* Description */}
              <div className="form-control w-full">
                <label className="label">
                  <span className="label-text font-semibold text-gray-800">
                    Description
                  </span>
                </label>
                <textarea
                  name="description"
                  placeholder="Describe the travel experience..."
                  rows={4}
                  className="textarea textarea-bordered w-full bg-gray-50 focus:bg-white resize-none"
                />
              </div>

              {/* Buttons */}
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  className="btn btn-outline btn-error rounded-lg"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm4 0a1 1 0 112 0v6a1 1 0 11-2 0V8z"
                      clipRule="evenodd"
                    />
                  </svg>
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn bg-cyan-600 hover:bg-cyan-700 text-white border-none rounded-lg"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path d="M7.707 3.293a1 1 0 010 1.414L5.414 7H11a7 7 0 017 7v2a1 1 0 11-2 0v-2a5 5 0 00-5-5H5.414l2.293 2.293a1 1 0 11-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" />
                  </svg>
                  Add Travel Package
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DestinationPage;
