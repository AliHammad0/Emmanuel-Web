
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Search,
  RefreshCw,
  Mail,
  Eye,
  Trash2,
  X,
  MessageSquare,
  Clock,
  CheckCircle,
  AlertCircle,
  User,
  Calendar,
} from "lucide-react";

const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:8080"
).replace(/\/$/, "");

const getToken = () =>
  localStorage.getItem("adminToken") ||
  localStorage.getItem("auth_token");

const getContactId = (contact) => contact._id || contact.id;

const formatDate = (date) => {
  if (!date) return "—";

  return new Date(date).toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const getStatusStyle = (status) => {
  switch (String(status || "").toLowerCase()) {
    case "read":
      return "bg-blue-50 text-blue-700";
    case "replied":
      return "bg-green-50 text-green-700";
    case "new":
      return "bg-amber-50 text-amber-700";
    default:
      return "bg-slate-100 text-slate-600";
  }
};

export default function Contacts() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [selectedContact, setSelectedContact] = useState(null);
  const [updatingId, setUpdatingId] = useState(null);

  const request = async (endpoint, options = {}) => {
    const token = getToken();

    const response = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...options.headers,
      },
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      throw new Error(data.message || "Request failed.");
    }

    return data;
  };

  const loadContacts = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const data = await request("/api/contacts");

      const list = Array.isArray(data)
        ? data
        : data.contacts || data.messages || data.data || [];

      setContacts(list);
    } catch (err) {
      console.error("Contacts loading error:", err);
      setError(err.message || "Messages load nahi ho sake.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadContacts();
  }, [loadContacts]);

  const filteredContacts = useMemo(() => {
    return contacts.filter((contact) => {
      const term = search.toLowerCase();

      const matchesSearch = [
        contact.name,
        contact.email,
        contact.subject,
        contact.message,
        contact.phone,
      ]
        .filter(Boolean)
        .some((value) => String(value).toLowerCase().includes(term));

      const status = String(contact.status || "new").toLowerCase();

      const matchesFilter =
        filter === "all" || status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [contacts, search, filter]);

  const updateStatus = async (contact, status) => {
    const id = getContactId(contact);
    if (!id) return;

    setUpdatingId(id);

    try {
      await request(`/api/contacts/${id}`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      });

      setContacts((previous) =>
        previous.map((item) =>
          getContactId(item) === id ? { ...item, status } : item
        )
      );

      setSelectedContact((previous) =>
        previous && getContactId(previous) === id
          ? { ...previous, status }
          : previous
      );
    } catch (err) {
      alert(err.message || "Status update nahi ho saka.");
    } finally {
      setUpdatingId(null);
    }
  };

  const deleteContact = async (contact) => {
    const id = getContactId(contact);
    if (!id) return;

    const confirmed = window.confirm(
      "Are you sure you want to delete this message?"
    );

    if (!confirmed) return;

    try {
      await request(`/api/contacts/${id}`, {
        method: "DELETE",
      });

      setContacts((previous) =>
        previous.filter((item) => getContactId(item) !== id)
      );

      if (
        selectedContact &&
        getContactId(selectedContact) === id
      ) {
        setSelectedContact(null);
      }
    } catch (err) {
      alert(err.message || "Message delete nahi ho saka.");
    }
  };

  const openDetails = async (contact) => {
    setSelectedContact(contact);

    if (String(contact.status || "new").toLowerCase() === "new") {
      await updateStatus(contact, "read");
    }
  };

  const newCount = contacts.filter(
    (item) => String(item.status || "new").toLowerCase() === "new"
  ).length;

  const readCount = contacts.filter(
    (item) => String(item.status || "").toLowerCase() === "read"
  ).length;

  const repliedCount = contacts.filter(
    (item) => String(item.status || "").toLowerCase() === "replied"
  ).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Contact Messages
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            View and manage all messages received from visitors.
          </p>
        </div>

        <button
          onClick={loadContacts}
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0A3D6F] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#082f55] disabled:opacity-60"
        >
          <RefreshCw
            size={16}
            className={loading ? "animate-spin" : ""}
          />
          Refresh
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">Total Messages</p>
            <MessageSquare className="text-blue-600" size={22} />
          </div>
          <h2 className="mt-3 text-3xl font-bold text-slate-900">
            {contacts.length}
          </h2>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">New Messages</p>
            <AlertCircle className="text-amber-600" size={22} />
          </div>
          <h2 className="mt-3 text-3xl font-bold text-slate-900">
            {newCount}
          </h2>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">Read Messages</p>
            <Eye className="text-blue-600" size={22} />
          </div>
          <h2 className="mt-3 text-3xl font-bold text-slate-900">
            {readCount}
          </h2>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">Replied</p>
            <CheckCircle className="text-green-600" size={22} />
          </div>
          <h2 className="mt-3 text-3xl font-bold text-slate-900">
            {repliedCount}
          </h2>
        </div>
      </div>

      {/* Messages */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col gap-4 border-b border-slate-100 p-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              All Messages
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              {filteredContacts.length} messages found
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search messages..."
                className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-[#0A3D6F] sm:w-64"
              />
            </div>

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-[#0A3D6F]"
            >
              <option value="all">All Messages</option>
              <option value="new">New</option>
              <option value="read">Read</option>
              <option value="replied">Replied</option>
            </select>
          </div>
        </div>

        {error && (
          <div className="m-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {loading ? (
          <div className="flex items-center justify-center py-16">
            <RefreshCw
              className="animate-spin text-[#0A3D6F]"
              size={30}
            />
          </div>
        ) : filteredContacts.length === 0 ? (
          <div className="px-5 py-16 text-center">
            <Mail className="mx-auto text-slate-300" size={42} />
            <h3 className="mt-4 font-semibold text-slate-800">
              No messages found
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Website contact messages will appear here.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-4 font-semibold">Name</th>
                  <th className="px-5 py-4 font-semibold">Email</th>
                  <th className="px-5 py-4 font-semibold">Subject</th>
                  <th className="px-5 py-4 font-semibold">Date</th>
                  <th className="px-5 py-4 font-semibold">Status</th>
                  <th className="px-5 py-4 text-right font-semibold">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {filteredContacts.map((contact) => (
                  <tr
                    key={getContactId(contact)}
                    className="transition hover:bg-slate-50"
                  >
                    <td className="px-5 py-4">
                      <p className="font-semibold text-slate-800">
                        {contact.name || "Unknown"}
                      </p>
                      {contact.phone && (
                        <p className="mt-1 text-xs text-slate-500">
                          {contact.phone}
                        </p>
                      )}
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-600">
                      {contact.email || "—"}
                    </td>

                    <td className="max-w-[200px] truncate px-5 py-4 text-sm text-slate-600">
                      {contact.subject || "No subject"}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 text-sm text-slate-500">
                      {formatDate(contact.createdAt)}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${getStatusStyle(
                          contact.status || "new"
                        )}`}
                      >
                        {contact.status || "New"}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => openDetails(contact)}
                          title="View message"
                          className="rounded-lg bg-blue-50 p-2 text-blue-700 transition hover:bg-blue-100"
                        >
                          <Eye size={17} />
                        </button>

                        <button
                          onClick={() => deleteContact(contact)}
                          title="Delete message"
                          className="rounded-lg bg-red-50 p-2 text-red-600 transition hover:bg-red-100"
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Message Details Modal */}
      {selectedContact && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4"
          onClick={() => setSelectedContact(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-100 p-5">
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  Message Details
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Full message from website visitor
                </p>
              </div>

              <button
                onClick={() => setSelectedContact(null)}
                className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100"
              >
                <X size={21} />
              </button>
            </div>

            <div className="space-y-5 p-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl bg-slate-50 p-4">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <User size={15} />
                    Name
                  </div>
                  <p className="mt-2 font-semibold text-slate-900">
                    {selectedContact.name || "Unknown"}
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 p-4">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <Mail size={15} />
                    Email
                  </div>
                  <p className="mt-2 break-all font-semibold text-slate-900">
                    {selectedContact.email || "—"}
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 p-4">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <MessageSquare size={15} />
                    Subject
                  </div>
                  <p className="mt-2 font-semibold text-slate-900">
                    {selectedContact.subject || "No subject"}
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 p-4">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <Calendar size={15} />
                    Received
                  </div>
                  <p className="mt-2 font-semibold text-slate-900">
                    {formatDate(selectedContact.createdAt)}
                  </p>
                </div>
              </div>

              {selectedContact.phone && (
                <div>
                  <p className="mb-2 text-sm font-semibold text-slate-700">
                    Phone
                  </p>
                  <p className="text-sm text-slate-600">
                    {selectedContact.phone}
                  </p>
                </div>
              )}

              <div>
                <p className="mb-2 text-sm font-semibold text-slate-700">
                  Message
                </p>
                <div className="whitespace-pre-wrap rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-7 text-slate-700">
                  {selectedContact.message || "No message content."}
                </div>
              </div>

              <div>
                <p className="mb-2 text-sm font-semibold text-slate-700">
                  Update Message Status
                </p>

                <div className="flex flex-wrap gap-2">
                  {["new", "read", "replied"].map((status) => (
                    <button
                      key={status}
                      disabled={
                        updatingId === getContactId(selectedContact)
                      }
                      onClick={() => updateStatus(selectedContact, status)}
                      className={`rounded-lg px-4 py-2 text-sm font-semibold capitalize transition ${
                        String(selectedContact.status || "new").toLowerCase() ===
                        status
                          ? "bg-[#0A3D6F] text-white"
                          : "border border-slate-200 text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </div>

              {selectedContact.email && (
                <a
                  href={`mailto:${selectedContact.email}?subject=${encodeURIComponent(
                    `Re: ${selectedContact.subject || "Your message"}`
                  )}`}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0A3D6F] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#082f55]"
                >
                  <Mail size={17} />
                  Reply by Email
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
