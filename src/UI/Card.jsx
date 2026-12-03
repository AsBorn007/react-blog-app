import { Link } from "react-router-dom";

const Card = ({ itemDetails }) => {
  const { body, id, title } = itemDetails;

  return (
    <div className="card bg-base-100 border border-base-300 shadow-sm hover:shadow-xl hover:border-primary/40 transition-all duration-300 hover:-translate-y-1 rounded-2xl overflow-hidden">

      <div className="card-body p-5 gap-3">

        {/* Post Number */}
        <div className="flex justify-between items-center">
          <span className="badge badge-primary badge-outline font-semibold">
            Post #{id}
          </span>

          <span className="text-xs text-base-content/50">
            ARTICLE
          </span>
        </div>

        {/* Title */}
        <h2 className="text-lg font-bold leading-snug line-clamp-2 min-h-12">
          {title}
        </h2>

        {/* Description */}
        <p className="text-sm text-base-content/70 leading-6 line-clamp-3">
          {body}
        </p>

        {/* Footer */}
        <div className="flex justify-between items-center border-t border-base-300 pt-3 mt-1">
          <span className="text-xs font-medium text-base-content/50">
            Article #{id}
          </span>

          <Link
            to={`/posts/${id}`}
            className="btn btn-primary btn-sm rounded-lg"
          >
            Read More <span>→</span>
          </Link>
        </div>

      </div>
    </div>
  );
};

export default Card;