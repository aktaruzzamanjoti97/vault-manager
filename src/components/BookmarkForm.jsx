import { useState } from 'react';

function BookmarkForm({ onAddBookmark }) {
  const [formData, setFormData] = useState({
    websiteUrl: '',
    faviconColor: '',
    category: '',
    username: '',
    password: ''
  });

  const [errors, setErrors] = useState({});

  // Form validation function
  const validateForm = () => {
    const newErrors = {};

    // Website URL validation
    if (!formData.websiteUrl.trim()) {
      newErrors.websiteUrl = 'Website URL is required';
    } else {
      try {
        new URL(formData.websiteUrl);
      } catch {
        newErrors.websiteUrl = 'Please enter a valid URL starting with http:// or https://';
      }
    }

    // Favicon color validation
    if (!formData.faviconColor || formData.faviconColor.trim() === '') {
      newErrors.faviconColor = 'Please select a favicon color';
    }

    // Category validation
    if (!formData.category.trim()) {
      newErrors.category = 'Please select a category';
    } else {
      const validCategories = ['Social', 'Video', 'Design', 'Streaming', 'Productivity', 'Entertainment', 'Shopping', 'Music'];
      if (!validCategories.includes(formData.category)) {
        newErrors.category = 'Please select a valid category';
      }
    }

    // Username validation
    if (!formData.username.trim()) {
      newErrors.username = 'Username is required';
    } else if (formData.username.trim().length < 2) {
      newErrors.username = 'Username must be at least 2 characters';
    }

    // Password validation
    if (!formData.password.trim()) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    } else if (formData.password.length > 50) {
      newErrors.password = 'Password cannot exceed 50 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm()) {
      onAddBookmark(formData);
      setFormData({
        websiteUrl: '',
        faviconColor: '',
        category: '',
        username: '',
        password: ''
      });
      setErrors({});
    }
  };

  const onReset = () => {
    setFormData({
      websiteUrl: '',
      faviconColor: '',
      category: '',
      username: '',
      password: ''
    });
    setErrors({});
  };

  return (
    <div className="max-w-7xl mx-auto mt-8 px-4">
      <form
        onSubmit={handleSubmit}
        className="mb-10 rounded-2xl border border-neutral-800 bg-linear-to-br from-neutral-900/70 to-neutral-800/40 p-8 shadow-2xl shadow-black/40 backdrop-blur"
      >
        <div className="mb-8 flex flex-col gap-3">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-blue-400">
            New bookmark
          </p>
          <h2 className="text-2xl font-semibold">
            Store website credentials safely
          </h2>
          <p className="text-sm text-neutral-400">
            Fill the details below. Your brand color helps us render
            a matching favicon.
          </p>
        </div>

        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/* Website URL Input */}
            <label className="flex flex-col gap-3 rounded-2xl border border-neutral-800 bg-neutral-900/60 p-5 text-sm transition focus-within:border-blue-500 focus-within:bg-neutral-900 focus-within:shadow-lg focus-within:shadow-blue-500/10">
              <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                Website URL
              </span>
              <input
                type="url"
                name="websiteUrl"
                value={formData.websiteUrl}
                onChange={handleInputChange}
                placeholder="https://example.com"
                className="w-full bg-transparent text-base text-white placeholder:text-neutral-500 focus:outline-none"
              />
              {errors.websiteUrl && (
                <span className="text-xs text-red-400">{errors.websiteUrl}</span>
              )}
              <span className="text-xs text-neutral-500">Include https:// for best results.</span>
            </label>

            {/* Color Picker */}
            <div className="rounded-2xl border border-neutral-800 bg-neutral-900/60 p-5 text-sm transition focus-within:border-blue-500 focus-within:bg-neutral-900 focus-within:shadow-lg focus-within:shadow-blue-500/10">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                    Favicon color
                  </p>
                  <p className="text-xs text-neutral-500">
                    Select the accent color we should
                    render.
                  </p>
                </div>
                <input
                  type="color"
                  name="faviconColor"
                  value={formData.faviconColor}
                  onChange={handleInputChange}
                  className="h-12 w-12 cursor-pointer rounded-full border border-neutral-700 bg-neutral-800 p-1 shadow-inner shadow-black/50"
                />
              </div>
              {errors.faviconColor && (
                <span className="text-xs text-red-400">{errors.faviconColor}</span>
              )}
              <div className="mt-5 flex items-center gap-3 text-xs text-neutral-500">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-neutral-700 bg-neutral-800/80 text-[10px] font-semibold uppercase text-neutral-400">
                  Hex
                </span>
                <span>Matches any brand primary color.</span>
              </div>
            </div>

            {/* Category Select */}
            <label className="flex flex-col gap-3 rounded-2xl border border-neutral-800 bg-neutral-900/60 p-5 text-sm transition focus-within:border-blue-500 focus-within:bg-neutral-900 focus-within:shadow-lg focus-within:shadow-blue-500/10">
              <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                Category
              </span>
              <select
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                className="w-full bg-transparent text-base text-white outline-none"
              >
                <option value="" className="bg-neutral-900 text-white">
                  Select category
                </option>
                <option value="Social" className="bg-neutral-900 text-white">
                  Social
                </option>
                <option value="Video" className="bg-neutral-900 text-white">
                  Video
                </option>
                <option value="Design" className="bg-neutral-900 text-white">
                  Design
                </option>
                <option value="Streaming" className="bg-neutral-900 text-white">
                  Streaming
                </option>
                <option value="Productivity" className="bg-neutral-900 text-white">
                  Productivity
                </option>
                <option value="Entertainment" className="bg-neutral-900 text-white">
                  Entertainment
                </option>
                <option value="Shopping" className="bg-neutral-900 text-white">
                  Shopping
                </option>
                <option value="Music" className="bg-neutral-900 text-white">
                  Music
                </option>
              </select>
              {errors.category && (
                <span className="text-xs text-red-400">{errors.category}</span>
              )}
              <span className="text-xs text-neutral-500">
                Helps you filter quicker later.
              </span>
            </label>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Username Input */}
            <label className="flex flex-col gap-3 rounded-2xl border border-neutral-800 bg-neutral-900/60 p-5 text-sm transition focus-within:border-blue-500 focus-within:bg-neutral-900 focus-within:shadow-lg focus-within:shadow-blue-500/10">
              <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                Username
              </span>
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleInputChange}
                placeholder="Enter username"
                className="w-full bg-transparent text-base text-white placeholder:text-neutral-500 focus:outline-none"
              />
              {errors.username && (
                <span className="text-xs text-red-400">{errors.username}</span>
              )}
              <span className="text-xs text-neutral-500">Use workspace or personal handle.</span>
            </label>

            {/* Password Input */}
            <label className="flex flex-col gap-3 rounded-2xl border border-neutral-800 bg-neutral-900/60 p-5 text-sm transition focus-within:border-blue-500 focus-within:bg-neutral-900 focus-within:shadow-lg focus-within:shadow-blue-500/10">
              <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                Password
              </span>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                placeholder="Enter password"
                className="w-full bg-transparent text-base text-white placeholder:text-neutral-500 focus:outline-none"
              />
              {errors.password && (
                <span className="text-xs text-red-400">{errors.password}</span>
              )}
              <span className="text-xs text-neutral-500">Choose at least 6 characters.</span>
            </label>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="text-xs text-neutral-500">
            By submitting you confirm the entry is safe to store.
          </div>
          <div className="flex flex-1 justify-end gap-3">
            <button
              type="button"
              onClick={onReset}
              className="w-full rounded-full border border-neutral-700 px-6 py-3 text-sm font-semibold text-neutral-200 transition hover:border-neutral-500 hover:text-white md:w-auto"
            >
              Clear
            </button>
            <button
              type="submit"
              className="w-full rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-500 md:w-auto"
            >
              Add Bookmark
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

export default BookmarkForm;