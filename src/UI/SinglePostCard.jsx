import { Link } from "react-router-dom";

const SinglePostCard = ({ itemDetails }) => {
  const { body, id, title, userId } = itemDetails;

  return (
    <div className="min-h-screen bg-base-200 px-4 py-10 sm:py-16">
      <div className="max-w-4xl mx-auto">

        {/* Navigation */}
        <div className="flex items-center justify-between mb-8">
          <Link
            to="/posts"
            className="btn btn-ghost rounded-full gap-2 normal-case"
          >
            <span className="text-xl">←</span>
            All Posts
          </Link>

          <span className="badge badge-primary badge-outline px-4 py-3">
            Article #{id}
          </span>
        </div>

        {/* Main Article */}
        <article className="bg-base-100 rounded-3xl overflow-hidden shadow-2xl border border-base-300">

          {/* Hero Section */}
          <div className="relative overflow-hidden bg-gradient-to-br from-indigo-950 via-violet-900 to-purple-700 px-6 py-12 sm:px-12 sm:py-16">
            <div className="absolute -right-12 -top-16 w-64 h-64 rounded-full bg-white/10 blur-2xl"></div>
            <div className="absolute -bottom-20 -left-10 w-56 h-56 rounded-full bg-fuchsia-400/20 blur-2xl"></div>

            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-6">
                <span className="badge bg-white/15 text-white border-white/20 py-3">
                  ✦ Featured Article
                </span>
                <span className="text-white/60 text-sm">
                   Post #{id}
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold text-white leading-tight tracking-tight">
                {title}
              </h1>

              <p className="mt-5 text-white/70 text-base sm:text-lg">
                A closer look at this article and its key ideas.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <div className="avatar placeholder">
                  <div className="bg-white/15 text-white rounded-full w-12">
                    <span className="text-lg font-bold">
                      {userId ?? "A"}
                    </span>
                  </div>
                </div>

                <div>
                  <p className="text-white font-semibold">
                    Author {userId ?? "Unknown"}
                  </p>
                  <p className="text-white/60 text-sm">
                    Blog Contributor
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Article Content */}
          <div className="px-6 py-8 sm:px-12 sm:py-12">
            <div className="flex items-center gap-3 mb-7">
              <div className="w-1 h-8 rounded-full bg-primary"></div>
              <h2 className="text-xl sm:text-2xl font-bold">
                Article Overview
              </h2>
            </div>

            <p className="text-base sm:text-lg leading-8 sm:leading-9 text-base-content/75">
              {body}
            </p>

            {/* Information Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-10">
              <div className="rounded-2xl bg-base-200 border border-base-300 p-5">
                <p className="text-sm text-base-content/60 mb-2">
                  ARTICLE NUMBER
                </p>
                <p className="text-2xl font-bold">#{id}</p>
              </div>

              <div className="rounded-2xl bg-base-200 border border-base-300 p-5">
                <p className="text-sm text-base-content/60 mb-2">
                  WRITTEN BY
                </p>
                <p className="text-2xl font-bold">
                  Author {userId ?? "Unknown"}
                </p>
              </div>
            </div>

            {/* Bottom Navigation */}
            <div className="mt-10 pt-7 border-t border-base-300 flex flex-col sm:flex-row justify-between items-center gap-5">
              <div>
                <h3 className="font-bold text-lg">
                  Enjoyed reading?
                </h3>
                <p className="text-sm text-base-content/60 mt-1">
                  Explore more articles from the blog.
                </p>
              </div>

              <Link
                to="/posts"
                className="btn btn-primary rounded-xl px-6 w-full sm:w-auto"
              >
                Explore Posts
                <span className="text-lg">→</span>
              </Link>
            </div>
          </div>
        </article>

        <p className="text-center text-sm text-base-content/50 mt-8">
          Thanks for taking the time to read.
        </p>
      </div>
    </div>
  );
};

export default SinglePostCard;