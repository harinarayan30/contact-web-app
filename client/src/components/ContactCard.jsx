import { HiStar, HiOutlineStar, HiPencil, HiTrash, HiMail, HiPhone, HiTag } from "react-icons/hi";

const ContactCard = ({ contact, onEdit, onDelete, onToggleFavorite }) => {
  // Generate avatar color from name
  const getAvatarColor = (name) => {
    const colors = [
      "from-blue-400 to-blue-600",
      "from-purple-400 to-purple-600",
      "from-emerald-400 to-emerald-600",
      "from-amber-400 to-amber-600",
      "from-rose-400 to-rose-600",
      "from-cyan-400 to-cyan-600",
      "from-indigo-400 to-indigo-600",
      "from-pink-400 to-pink-600",
    ];
    const index = name.charCodeAt(0) % colors.length;
    return colors[index];
  };

  const initials = contact.name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <div className="card-hover p-5 animate-fade-in group" id={`contact-${contact._id}`}>
      <div className="flex items-start justify-between mb-4">
        {/* Avatar + Name */}
        <div className="flex items-center gap-3 min-w-0">
          <div
            className={`w-11 h-11 rounded-xl bg-gradient-to-br ${getAvatarColor(
              contact.name
            )} flex items-center justify-center flex-shrink-0 shadow-md`}
          >
            <span className="text-white font-bold text-sm">{initials}</span>
          </div>
          <div className="min-w-0">
            <h3 className="font-semibold text-gray-900 dark:text-white truncate">
              {contact.name}
            </h3>
            {contact.email && (
              <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-dark-muted mt-0.5">
                <HiMail className="w-3 h-3 flex-shrink-0" />
                <span className="truncate">{contact.email}</span>
              </div>
            )}
          </div>
        </div>

        {/* Favorite button */}
        <button
          onClick={() => onToggleFavorite(contact)}
          className="p-1.5 rounded-lg hover:bg-yellow-50 dark:hover:bg-yellow-900/20 transition-colors flex-shrink-0"
          id={`fav-${contact._id}`}
          title={contact.favorite ? "Remove from favorites" : "Add to favorites"}
        >
          {contact.favorite ? (
            <HiStar className="w-5 h-5 text-yellow-500" />
          ) : (
            <HiOutlineStar className="w-5 h-5 text-gray-300 dark:text-gray-600 group-hover:text-yellow-400 transition-colors" />
          )}
        </button>
      </div>

      {/* Phone */}
      {contact.phone && (
        <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-dark-muted mb-2">
          <HiPhone className="w-4 h-4 flex-shrink-0 text-gray-400" />
          <span>{contact.phone}</span>
        </div>
      )}

      {/* Tags */}
      {contact.tags?.length > 0 && (
        <div className="flex items-center gap-1.5 flex-wrap mb-3">
          <HiTag className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
          {contact.tags.map((tag, i) => (
            <span
              key={i}
              className="px-2 py-0.5 text-xs font-medium bg-primary-50 text-primary-700 dark:bg-primary-900/30 dark:text-primary-300 rounded-lg"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      {/* Notes */}
      {contact.notes && (
        <p className="text-xs text-gray-500 dark:text-dark-muted line-clamp-2 mb-3">
          {contact.notes}
        </p>
      )}

      {/* Actions */}
      <div className="flex items-center gap-2 pt-3 border-t border-gray-100 dark:border-dark-border">
        <button
          onClick={() => onEdit(contact)}
          className="flex-1 flex items-center justify-center gap-1.5 py-2 text-xs font-medium text-primary-600 dark:text-primary-400 hover:bg-primary-50 dark:hover:bg-primary-900/20 rounded-lg transition-colors"
          id={`edit-${contact._id}`}
        >
          <HiPencil className="w-3.5 h-3.5" />
          Edit
        </button>
        <button
          onClick={() => onDelete(contact)}
          className="flex-1 flex items-center justify-center gap-1.5 py-2 text-xs font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
          id={`delete-${contact._id}`}
        >
          <HiTrash className="w-3.5 h-3.5" />
          Delete
        </button>
      </div>
    </div>
  );
};

export default ContactCard;
