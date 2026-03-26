import { useState, useEffect, useCallback, useMemo } from "react";
import { getContacts, createContact, updateContact, deleteContact } from "../services/api";
import { exportContactsToCSV, debounce } from "../utils/helpers";
import ContactCard from "../components/ContactCard";
import ContactModal from "../components/ContactModal";
import ConfirmDialog from "../components/ConfirmDialog";
import toast from "react-hot-toast";
import {
  HiPlus,
  HiSearch,
  HiDownload,
  HiFilter,
  HiStar,
  HiSortDescending,
  HiX,
  HiUsers,
} from "react-icons/hi";

const Dashboard = () => {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [selectedTag, setSelectedTag] = useState("");
  const [showFavorites, setShowFavorites] = useState(false);
  const [sortBy, setSortBy] = useState("newest");
  const [showFilters, setShowFilters] = useState(false);

  // Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [editingContact, setEditingContact] = useState(null);

  // Confirm dialog state
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deletingContact, setDeletingContact] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  // Debounced search (300ms)
  const debouncedSetSearch = useCallback(
    debounce((value) => {
      setDebouncedSearch(value);
    }, 300),
    []
  );

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
    debouncedSetSearch(e.target.value);
  };

  // Fetch contacts
  const fetchContacts = useCallback(async () => {
    try {
      setLoading(true);
      const params = {};
      if (debouncedSearch) params.search = debouncedSearch;
      if (selectedTag) params.tag = selectedTag;
      if (showFavorites) params.favorite = "true";
      if (sortBy === "name") params.sort = "name";
      if (sortBy === "oldest") params.sort = "oldest";

      const res = await getContacts(params);
      setContacts(res.data);
    } catch (error) {
      toast.error("Failed to load contacts");
    } finally {
      setLoading(false);
    }
  }, [debouncedSearch, selectedTag, showFavorites, sortBy]);

  useEffect(() => {
    fetchContacts();
  }, [fetchContacts]);

  // Extract unique tags from contacts
  const allTags = useMemo(() => {
    const tagSet = new Set();
    contacts.forEach((c) => c.tags?.forEach((t) => tagSet.add(t)));
    return Array.from(tagSet).sort();
  }, [contacts]);

  // Create contact
  const handleCreate = async (data) => {
    try {
      await createContact(data);
      toast.success("Contact created!");
      fetchContacts();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to create contact");
      throw error;
    }
  };

  // Update contact
  const handleUpdate = async (data) => {
    try {
      await updateContact(editingContact._id, data);
      toast.success("Contact updated!");
      fetchContacts();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update contact");
      throw error;
    }
  };

  // Delete contact
  const handleDelete = async () => {
    try {
      setDeleteLoading(true);
      await deleteContact(deletingContact._id);
      toast.success("Contact deleted!");
      setConfirmOpen(false);
      setDeletingContact(null);
      fetchContacts();
    } catch (error) {
      toast.error("Failed to delete contact");
    } finally {
      setDeleteLoading(false);
    }
  };

  // Toggle favorite
  const handleToggleFavorite = async (contact) => {
    try {
      await updateContact(contact._id, { favorite: !contact.favorite });
      fetchContacts();
      toast.success(contact.favorite ? "Removed from favorites" : "Added to favorites");
    } catch (error) {
      toast.error("Failed to update favorite");
    }
  };

  // Open edit modal
  const handleEdit = (contact) => {
    setEditingContact(contact);
    setModalOpen(true);
  };

  // Open delete confirm
  const handleDeleteClick = (contact) => {
    setDeletingContact(contact);
    setConfirmOpen(true);
  };

  // Clear all filters
  const clearFilters = () => {
    setSearch("");
    setDebouncedSearch("");
    setSelectedTag("");
    setShowFavorites(false);
    setSortBy("newest");
  };

  const hasActiveFilters = debouncedSearch || selectedTag || showFavorites || sortBy !== "newest";

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white">
              Contacts
            </h1>
            <p className="text-sm text-gray-500 dark:text-dark-muted mt-1">
              {contacts.length} contact{contacts.length !== 1 ? "s" : ""} total
            </p>
          </div>

          <div className="flex items-center gap-2">
            {/* Export CSV */}
            {contacts.length > 0 && (
              <button
                onClick={() => {
                  exportContactsToCSV(contacts);
                  toast.success("Contacts exported!");
                }}
                className="btn-secondary text-xs sm:text-sm"
                id="export-csv-btn"
              >
                <HiDownload className="w-4 h-4 mr-1.5" />
                Export CSV
              </button>
            )}

            {/* Add Contact */}
            <button
              onClick={() => {
                setEditingContact(null);
                setModalOpen(true);
              }}
              className="btn-primary text-xs sm:text-sm"
              id="add-contact-btn"
            >
              <HiPlus className="w-4 h-4 mr-1.5" />
              Add Contact
            </button>
          </div>
        </div>

        {/* Search & Filters */}
        <div className="card p-4 mb-6">
          <div className="flex flex-col sm:flex-row gap-3">
            {/* Search bar */}
            <div className="relative flex-1">
              <HiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={search}
                onChange={handleSearchChange}
                className="input-field pl-11"
                placeholder="Search by name or email..."
                id="search-input"
              />
            </div>

            {/* Filter toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`btn-secondary ${
                showFilters
                  ? "bg-primary-50 border-primary-300 text-primary-700 dark:bg-primary-900/30 dark:border-primary-700 dark:text-primary-300"
                  : ""
              }`}
              id="toggle-filters-btn"
            >
              <HiFilter className="w-4 h-4 mr-1.5" />
              Filters
              {hasActiveFilters && (
                <span className="ml-1.5 w-2 h-2 bg-primary-500 rounded-full" />
              )}
            </button>
          </div>

          {/* Expanded filters */}
          {showFilters && (
            <div className="mt-3 pt-3 border-t border-gray-100 dark:border-dark-border flex flex-wrap gap-2 animate-fade-in">
              {/* Favorite filter */}
              <button
                onClick={() => setShowFavorites(!showFavorites)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors ${
                  showFavorites
                    ? "bg-yellow-50 border-yellow-300 text-yellow-700 dark:bg-yellow-900/30 dark:border-yellow-700 dark:text-yellow-300"
                    : "bg-white border-gray-200 text-gray-600 hover:bg-gray-50 dark:bg-dark-card dark:border-dark-border dark:text-dark-muted"
                }`}
                id="favorite-filter-btn"
              >
                <HiStar className="w-3.5 h-3.5" />
                Favorites
              </button>

              {/* Sort */}
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border bg-white border-gray-200 dark:bg-dark-card dark:border-dark-border">
                <HiSortDescending className="w-3.5 h-3.5 text-gray-400" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-transparent text-gray-600 dark:text-dark-muted text-xs focus:outline-none cursor-pointer"
                  id="sort-select"
                >
                  <option value="newest">Newest</option>
                  <option value="oldest">Oldest</option>
                  <option value="name">A-Z</option>
                </select>
              </div>

              {/* Tag filters */}
              {allTags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setSelectedTag(selectedTag === tag ? "" : tag)}
                  className={`inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors ${
                    selectedTag === tag
                      ? "bg-primary-50 border-primary-300 text-primary-700 dark:bg-primary-900/30 dark:border-primary-700 dark:text-primary-300"
                      : "bg-white border-gray-200 text-gray-600 hover:bg-gray-50 dark:bg-dark-card dark:border-dark-border dark:text-dark-muted"
                  }`}
                >
                  #{tag}
                </button>
              ))}

              {/* Clear filters */}
              {hasActiveFilters && (
                <button
                  onClick={clearFilters}
                  className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded-lg border border-red-200 text-red-600 hover:bg-red-50 dark:border-red-800 dark:text-red-400 dark:hover:bg-red-900/20 transition-colors"
                  id="clear-filters-btn"
                >
                  <HiX className="w-3 h-3" />
                  Clear
                </button>
              )}
            </div>
          )}
        </div>

        {/* Contact Grid */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="w-10 h-10 border-4 border-primary-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : contacts.length === 0 ? (
          // Empty state
          <div className="text-center py-20 animate-fade-in">
            <div className="w-20 h-20 mx-auto mb-4 bg-gray-100 dark:bg-dark-card rounded-2xl flex items-center justify-center">
              <HiUsers className="w-10 h-10 text-gray-300 dark:text-gray-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              {hasActiveFilters ? "No contacts found" : "No contacts yet"}
            </h3>
            <p className="text-sm text-gray-500 dark:text-dark-muted mb-6 max-w-sm mx-auto">
              {hasActiveFilters
                ? "Try adjusting your search or filter criteria."
                : "Add your first contact to get started with managing your network."}
            </p>
            {!hasActiveFilters && (
              <button
                onClick={() => {
                  setEditingContact(null);
                  setModalOpen(true);
                }}
                className="btn-primary"
                id="empty-add-btn"
              >
                <HiPlus className="w-4 h-4 mr-1.5" />
                Add Your First Contact
              </button>
            )}
            {hasActiveFilters && (
              <button onClick={clearFilters} className="btn-secondary">
                <HiX className="w-4 h-4 mr-1.5" />
                Clear Filters
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {contacts.map((contact) => (
              <ContactCard
                key={contact._id}
                contact={contact}
                onEdit={handleEdit}
                onDelete={handleDeleteClick}
                onToggleFavorite={handleToggleFavorite}
              />
            ))}
          </div>
        )}
      </div>

      {/* Contact Modal */}
      <ContactModal
        isOpen={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setEditingContact(null);
        }}
        onSubmit={editingContact ? handleUpdate : handleCreate}
        contact={editingContact}
      />

      {/* Confirm Delete Dialog */}
      <ConfirmDialog
        isOpen={confirmOpen}
        title="Delete Contact"
        message={`Are you sure you want to delete "${deletingContact?.name}"? This action cannot be undone.`}
        onConfirm={handleDelete}
        onCancel={() => {
          setConfirmOpen(false);
          setDeletingContact(null);
        }}
        loading={deleteLoading}
      />
    </div>
  );
};

export default Dashboard;
