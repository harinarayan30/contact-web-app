// CSV export utility
export const exportContactsToCSV = (contacts) => {
  if (!contacts.length) return;

  const headers = ["Name", "Email", "Phone", "Tags", "Notes", "Favorite"];
  const rows = contacts.map((c) => [
    c.name,
    c.email || "",
    c.phone || "",
    (c.tags || []).join("; "),
    (c.notes || "").replace(/,/g, " "),
    c.favorite ? "Yes" : "No",
  ]);

  const csvContent = [headers, ...rows]
    .map((row) => row.map((cell) => `"${cell}"`).join(","))
    .join("\n");

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `contacts_${new Date().toISOString().split("T")[0]}.csv`;
  link.click();
  URL.revokeObjectURL(url);
};

// Debounce utility
export const debounce = (func, delay = 300) => {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => func(...args), delay);
  };
};
