function NoResults({ searchTerm }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-4">
      <div className="max-w-md text-center space-y-6">
        {/* Icon */}
        <div className="mx-auto w-20 h-20 rounded-full border border-neutral-800 bg-neutral-900/60 flex items-center justify-center">
          <svg
            className="w-8 h-8 text-neutral-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M9.172 14.828a4 4 0 015.656 0M12 11h.01"
            />
          </svg>
        </div>

        <div className="space-y-3">
          <h3 className="text-xl font-semibold text-white">
            No results found
          </h3>

          <p className="text-sm text-neutral-400">
            We couldn't find any credentials matching "
            <span className="text-white font-medium">{searchTerm}</span>"
          </p>

          <div className="pt-2 space-y-2">
            <p className="text-xs text-neutral-500">
              Try searching with:
            </p>
            <ul className="text-xs text-neutral-500 space-y-1">
              <li>• Website name (e.g., Facebook, GitHub)</li>
              <li>• Category (e.g., Social, Shopping)</li>
              <li>• Username</li>
              <li>• Full URL (e.g., facebook.com)</li>
            </ul>
          </div>
        </div>

        <div className="pt-2">
          <button
            onClick={() => window.location.reload()}
            className="inline-flex items-center gap-2 rounded-2xl border border-neutral-800 bg-neutral-900/60 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-neutral-300 transition hover:border-blue-500 hover:text-white"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
              />
            </svg>
            Clear Search
          </button>
        </div>
      </div>
    </div>
  );
}

export default NoResults;